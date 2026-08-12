/* Poke-Guestbook — visitors leave a Pokemon on a shared field.
 *
 * Storage is resolved at load time: if the placement API answers, placements
 * are shared and permanent. If the site is hosted as plain static files with
 * no backend, it falls back to this browser's localStorage so the page still
 * works — just privately. See server/app.py for the API.
 */
(function () {
  var canvas = document.getElementById('field');
  if (!canvas || !window.SPRITES) return;

  var ctx = canvas.getContext('2d');
  var SPRITES = window.SPRITES;
  var byId = {};
  SPRITES.forEach(function (s) { byId[s.id] = s; });

  var TILE = 44;          // css px per tile
  var SPRITE_PX = 16;     // sprite is 16x16 units
  var COLS = 16;
  var ROWS = 8;

  var LOCAL_KEY = 'pokeguestbook-local';
  var TOKEN_KEY = 'pokeguestbook-placed';

  var placements = [];    // {pokemon,x,y,name,created}
  var occupied = {};      // "x,y" -> placement
  var hover = null;       // {x,y}
  var dropping = null;    // placement being animated in
  var mode = 'local';     // 'api' | 'local'
  var hasPlaced = false;
  var raf = null;

  var statusEl = document.getElementById('gb-status');
  var countEl = document.getElementById('gb-count');
  var tooltip = document.getElementById('gb-tooltip');
  var modal = document.getElementById('gb-modal');
  var picker = document.getElementById('gb-picker');
  var nameInput = document.getElementById('gb-name');
  var confirmBtn = document.getElementById('gb-confirm');
  var cancelBtn = document.getElementById('gb-cancel');
  var modalError = document.getElementById('gb-error');

  var pendingTile = null;
  var chosen = null;
  var openedAt = 0;

  /* ---------- storage ---------- */

  var Store = {
    load: function () {
      return fetch('api/placements', { headers: { 'Accept': 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('no api');
          return r.json();
        })
        .then(function (data) {
          mode = 'api';
          return data;
        })
        .catch(function () {
          mode = 'local';
          return Store.localState();
        });
    },

    localState: function () {
      var saved = [];
      try {
        saved = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
      } catch (e) { saved = []; }
      return { cols: COLS, rows: rowsFor(saved.length), placements: saved };
    },

    save: function (p) {
      if (mode === 'api') {
        return fetch('api/placements', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(p)
        }).then(function (r) {
          return r.json().then(function (body) {
            if (!r.ok) throw new Error(body.error || 'Could not place that.');
            return body.placement;
          });
        });
      }
      // local fallback
      var saved = Store.localState().placements;
      if (saved.some(function (s) { return s.x === p.x && s.y === p.y; })) {
        return Promise.reject(new Error('Someone just took that spot!'));
      }
      p.created = Math.floor(Date.now() / 1000);
      saved.push(p);
      localStorage.setItem(LOCAL_KEY, JSON.stringify(saved));
      return Promise.resolve(p);
    }
  };

  // Mirrors rows_for() in server/app.py — the field grows as it fills.
  function rowsFor(count) {
    var rows = 8;
    while (count >= COLS * rows * 0.8) rows += 4;
    return rows;
  }

  /* ---------- layout ---------- */

  function resize() {
    canvas.width = COLS * TILE * ratio();
    canvas.height = ROWS * TILE * ratio();
    canvas.style.aspectRatio = (COLS * TILE) + ' / ' + (ROWS * TILE);
  }

  function ratio() {
    return Math.min(2, window.devicePixelRatio || 1);
  }

  function apply(state) {
    COLS = state.cols || COLS;
    ROWS = state.rows || ROWS;
    placements = state.placements || [];
    occupied = {};
    placements.forEach(function (p) { occupied[p.x + ',' + p.y] = p; });
    resize();
    updateStatus();
  }

  function updateStatus() {
    countEl.textContent = placements.length;
    if (mode === 'local') {
      statusEl.textContent =
        'Demo mode — the backend is not running, so your Pokémon is saved in this browser only.';
      statusEl.hidden = false;
    } else {
      statusEl.hidden = true;
    }
  }

  /* ---------- drawing ---------- */

  function drawSprite(sp, px, py, size, alpha) {
    var unit = size / SPRITE_PX;
    ctx.globalAlpha = alpha === undefined ? 1 : alpha;
    for (var row = 0; row < SPRITE_PX; row++) {
      var line = sp.px[row];
      for (var col = 0; col < SPRITE_PX; col++) {
        var ch = line[col];
        if (ch === '.') continue;
        ctx.fillStyle = sp.palette[ch];
        // +1 closes hairline seams between pixels at fractional scales
        ctx.fillRect(px + col * unit, py + row * unit, unit + 0.5, unit + 0.5);
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawBall(cx, cy, r) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e3453a';
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#33312e';
    ctx.lineWidth = Math.max(1, r * 0.16);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r, cy);
    ctx.lineTo(cx + r, cy);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function draw(now) {
    var R = ratio();
    ctx.setTransform(R, 0, 0, R, 0, 0);
    var w = COLS * TILE;
    var h = ROWS * TILE;

    // grass
    ctx.fillStyle = '#e8f3e0';
    ctx.fillRect(0, 0, w, h);

    // checkerboard tiles
    for (var y = 0; y < ROWS; y++) {
      for (var x = 0; x < COLS; x++) {
        if ((x + y) % 2 === 0) {
          ctx.fillStyle = '#dfeed4';
          ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
        }
      }
    }

    // hover highlight on empty tiles
    if (hover && !occupied[hover.x + ',' + hover.y] && !hasPlaced) {
      ctx.fillStyle = 'rgba(51,195,240,0.25)';
      ctx.fillRect(hover.x * TILE, hover.y * TILE, TILE, TILE);
      ctx.strokeStyle = '#33c3f0';
      ctx.lineWidth = 2;
      ctx.strokeRect(hover.x * TILE + 1, hover.y * TILE + 1, TILE - 2, TILE - 2);
    }

    // resident Pokemon, with a gentle idle bob
    var size = TILE - 8;
    for (var i = 0; i < placements.length; i++) {
      var p = placements[i];
      if (dropping && dropping.x === p.x && dropping.y === p.y) continue;
      var sp = byId[p.pokemon];
      if (!sp) continue;
      var phase = (p.x * 7 + p.y * 13) * 0.7;
      var bob = Math.sin(now / 420 + phase) * 1.6;
      drawSprite(sp, p.x * TILE + 4, p.y * TILE + 4 + bob, size);
    }

    // drop-in animation
    if (dropping) {
      var t = now - dropping.start;
      var px = dropping.x * TILE;
      var py = dropping.y * TILE;
      var cx = px + TILE / 2;

      if (t < 420) {
        // ball falls and squashes on landing
        var k = Math.min(1, t / 420);
        var eased = k * k;
        var cy = py + TILE / 2 - (1 - eased) * TILE * 2.6;
        drawBall(cx, cy, TILE * 0.22);
      } else if (t < 620) {
        // flash of light as it opens
        var f = (t - 420) / 200;
        ctx.globalAlpha = 1 - f;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, py + TILE / 2, TILE * (0.25 + f * 0.6), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else {
        // sprite scales up into place
        var g = Math.min(1, (t - 620) / 260);
        var s = 0.4 + 0.6 * g;
        var sp2 = byId[dropping.pokemon];
        if (sp2) {
          var sz = size * s;
          drawSprite(sp2, cx - sz / 2, py + 4 + (size - sz), sz);
        }
        if (t > 980) dropping = null;
      }
    }

    // grid lines last, so they sit above the grass but under nothing else
    ctx.strokeStyle = 'rgba(70,110,60,0.12)';
    ctx.lineWidth = 1;
    for (var gx = 1; gx < COLS; gx++) {
      ctx.beginPath();
      ctx.moveTo(gx * TILE + 0.5, 0);
      ctx.lineTo(gx * TILE + 0.5, h);
      ctx.stroke();
    }
    for (var gy = 1; gy < ROWS; gy++) {
      ctx.beginPath();
      ctx.moveTo(0, gy * TILE + 0.5);
      ctx.lineTo(w, gy * TILE + 0.5);
      ctx.stroke();
    }
  }

  function loop(now) {
    draw(now);
    raf = requestAnimationFrame(loop);
  }

  /* ---------- interaction ---------- */

  function tileFromEvent(e) {
    var r = canvas.getBoundingClientRect();
    var scale = (COLS * TILE) / r.width;
    var x = Math.floor((e.clientX - r.left) * scale / TILE);
    var y = Math.floor((e.clientY - r.top) * scale / TILE);
    if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return null;
    return { x: x, y: y };
  }

  canvas.addEventListener('mousemove', function (e) {
    var t = tileFromEvent(e);
    hover = t;
    var p = t && occupied[t.x + ',' + t.y];
    if (p) {
      var sp = byId[p.pokemon];
      var who = p.name ? 'Placed by ' + p.name : 'Placed by a visitor';
      tooltip.textContent = 'A wild ' + (sp ? sp.name : p.pokemon) + ' appeared! (' + who + ')';
      tooltip.hidden = false;
      var r = canvas.getBoundingClientRect();
      var scale = r.width / (COLS * TILE);
      tooltip.style.left = (r.left + window.scrollX + (p.x + 0.5) * TILE * scale) + 'px';
      tooltip.style.top = (r.top + window.scrollY + p.y * TILE * scale - 8) + 'px';
      canvas.style.cursor = 'help';
    } else {
      tooltip.hidden = true;
      canvas.style.cursor = hasPlaced ? 'not-allowed' : 'pointer';
    }
  });

  canvas.addEventListener('mouseleave', function () {
    hover = null;
    tooltip.hidden = true;
  });

  canvas.addEventListener('click', function (e) {
    var t = tileFromEvent(e);
    if (!t) return;
    if (occupied[t.x + ',' + t.y]) return;
    if (hasPlaced) {
      statusEl.textContent = 'You have already left your mark on the field. Thanks for visiting!';
      statusEl.hidden = false;
      return;
    }
    openModal(t);
  });

  /* ---------- modal ---------- */

  function buildPicker() {
    SPRITES.forEach(function (sp) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gb-choice';
      btn.setAttribute('data-id', sp.id);
      btn.setAttribute('aria-label', sp.name);

      var c = document.createElement('canvas');
      c.width = 48; c.height = 48;
      var cc = c.getContext('2d');
      var unit = 48 / SPRITE_PX;
      for (var row = 0; row < SPRITE_PX; row++) {
        for (var col = 0; col < SPRITE_PX; col++) {
          var ch = sp.px[row][col];
          if (ch === '.') continue;
          cc.fillStyle = sp.palette[ch];
          cc.fillRect(col * unit, row * unit, unit + 0.5, unit + 0.5);
        }
      }
      btn.appendChild(c);
      var label = document.createElement('span');
      label.textContent = sp.name;
      btn.appendChild(label);

      btn.addEventListener('click', function () {
        chosen = sp.id;
        Array.prototype.forEach.call(
          picker.querySelectorAll('.gb-choice'),
          function (b) { b.classList.remove('is-chosen'); }
        );
        btn.classList.add('is-chosen');
        confirmBtn.disabled = false;
      });

      picker.appendChild(btn);
    });
  }

  function openModal(tile) {
    pendingTile = tile;
    chosen = null;
    confirmBtn.disabled = true;
    confirmBtn.textContent = 'Place it';
    modalError.hidden = true;
    Array.prototype.forEach.call(
      picker.querySelectorAll('.gb-choice'),
      function (b) { b.classList.remove('is-chosen'); }
    );
    modal.hidden = false;
    document.body.classList.add('gb-modal-open');
    openedAt = performance.now();

    // Focus the dialog itself, never a species button. Focusing a choice means
    // a stray Enter/Space silently picks the first Pokemon — and a placement is
    // permanent and one-per-visitor, so it must be deliberate.
    var box = modal.querySelector('.gb-modal-box');
    if (box) box.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('gb-modal-open');
    pendingTile = null;
  }

  cancelBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  confirmBtn.addEventListener('click', function () {
    if (!chosen || !pendingTile) return;
    // A placement is permanent, so ignore a confirm that arrives in the same
    // instant the dialog opened — that is a stray/replayed click, not a person.
    if (performance.now() - openedAt < 250) return;
    confirmBtn.disabled = true;
    confirmBtn.textContent = 'Placing…';
    modalError.hidden = true;

    Store.save({
      pokemon: chosen,
      x: pendingTile.x,
      y: pendingTile.y,
      name: (nameInput.value || '').trim().slice(0, 24)
    }).then(function (p) {
      placements.push(p);
      occupied[p.x + ',' + p.y] = p;
      dropping = { x: p.x, y: p.y, pokemon: p.pokemon, start: performance.now() };

      // the field grows as it fills
      var want = rowsFor(placements.length);
      if (want !== ROWS) { ROWS = want; resize(); }

      hasPlaced = true;
      try { localStorage.setItem(TOKEN_KEY, '1'); } catch (e) {}
      closeModal();
      updateStatus();
      if (mode === 'api') {
        statusEl.textContent = 'Thanks! Your Pokémon is on the field for every future visitor.';
        statusEl.hidden = false;
      }
    }).catch(function (err) {
      modalError.textContent = err.message || 'Something went wrong.';
      modalError.hidden = false;
      confirmBtn.disabled = false;
      confirmBtn.textContent = 'Place it';
    });
  });

  /* ---------- boot ---------- */

  buildPicker();
  try { hasPlaced = localStorage.getItem(TOKEN_KEY) === '1'; } catch (e) {}

  Store.load().then(function (state) {
    apply(state);
    raf = requestAnimationFrame(loop);
  });

  window.addEventListener('resize', resize);
})();
