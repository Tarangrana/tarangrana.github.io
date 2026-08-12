/* Elemental Defender — single-screen defence.
 *
 * You pick a starter and hold the centre. Wild Pokemon close in from the edges;
 * click to fire. Each starter fires a genuinely different projectile:
 *
 *   Bulbasaur  Razor Leaf  pierces straight through a line of targets
 *   Charmander Ember       explodes on impact, damaging everything nearby
 *   Squirtle   Water Gun   weak, but knocks targets back to buy you time
 *
 * Sprites: PokeAPI/sprites (raw PNGs in assets/pokemon/).
 */
(function () {
  var canvas = document.getElementById('d-canvas');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var W = 760, H = 460;
  var DPR = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = W * DPR;
  canvas.height = H * DPR;

  var CX = W / 2, CY = H / 2;

  var waveEl = document.getElementById('d-wave');
  var scoreEl = document.getElementById('d-score');
  var hpEl = document.getElementById('d-hp');
  var overlay = document.getElementById('d-overlay');
  var titleEl = document.getElementById('d-title');
  var textEl = document.getElementById('d-text');
  var startBtn = document.getElementById('d-start');
  var pickWrap = document.getElementById('d-pick');
  var nameWrap = document.getElementById('d-name-wrap');
  var nameInput = document.getElementById('d-name');
  var boardEl = document.getElementById('d-board');

  var BOARD_KEY = 'defender-board';
  var BOARD_MAX = 8;

  var STARTERS = [
    {
      id: 'bulbasaur', name: 'Bulbasaur', move: 'Razor Leaf',
      blurb: 'Pierces through everything in a line.',
      colour: '#5aa469', cooldown: 380,
      shot: { kind: 'pierce', speed: 520, damage: 34, radius: 7, life: 1600 }
    },
    {
      id: 'charmander', name: 'Charmander', move: 'Ember',
      blurb: 'Explodes on impact, hits a whole cluster.',
      colour: '#f0803c', cooldown: 620,
      shot: { kind: 'blast', speed: 380, damage: 26, splash: 62, splashDamage: 30, radius: 8, life: 1800 }
    },
    {
      id: 'squirtle', name: 'Squirtle', move: 'Water Gun',
      blurb: 'Low damage, but shoves them back.',
      colour: '#5b9bd5', cooldown: 300,
      shot: { kind: 'push', speed: 600, damage: 14, knockback: 74, radius: 7, life: 1400 }
    }
  ];

  var FOES = [
    { id: 'rattata', hp: 46, speed: 30, size: 40, points: 10 },
    { id: 'zubat',   hp: 38, speed: 44, size: 40, points: 12 },
    { id: 'geodude', hp: 96, speed: 20, size: 44, points: 20 },
    { id: 'gastly',  hp: 54, speed: 36, size: 42, points: 15 },
    { id: 'voltorb', hp: 62, speed: 34, size: 38, points: 14 },
    { id: 'koffing', hp: 78, speed: 26, size: 42, points: 18 }
  ];

  var sprites = {};
  var running = false, raf = null, last = 0, now = 0;
  var starter, foes, shots, blasts, motes;
  var score, hp, wave, waveTimer, spawnTimer, lastShot, shake, lastScore;
  var aim = { x: CX, y: 60 };

  /* ---------- helpers ---------- */

  function loadSprites() {
    var ids = STARTERS.map(function (s) { return s.id; })
      .concat(FOES.map(function (f) { return f.id; }));
    return Promise.all(ids.map(function (id) {
      return new Promise(function (resolve) {
        var im = new Image();
        im.onload = function () { sprites[id] = im; resolve(); };
        im.onerror = function () { resolve(); };   // draw a fallback circle instead
        im.src = 'assets/pokemon/' + id + '.png';
      });
    }));
  }

  function drawSprite(id, x, y, size, tint) {
    var im = sprites[id];
    if (!im) {
      ctx.fillStyle = tint || '#888';
      ctx.beginPath();
      ctx.arc(x, y, size / 2, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    ctx.drawImage(im, x - size / 2, y - size / 2, size, size);
  }

  /* ---------- leaderboard ---------- */

  function loadBoard() {
    try {
      var raw = JSON.parse(localStorage.getItem(BOARD_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }

  function cleanName(v) {
    return String(v || '').replace(/<[^>]*>/g, '').replace(/[^\w \-'.]/g, '')
      .trim().slice(0, 16) || 'Anonymous';
  }

  function saveScore(name, value, who) {
    var board = loadBoard();
    var row = { name: cleanName(name), score: value, starter: who, at: Date.now() };
    board.push(row);
    board.sort(function (a, b) { return b.score - a.score || a.at - b.at; });
    board = board.slice(0, BOARD_MAX);
    localStorage.setItem(BOARD_KEY, JSON.stringify(board));
    return row;
  }

  function renderBoard(mine) {
    var board = loadBoard();
    boardEl.innerHTML = '';
    if (!board.length) {
      var li = document.createElement('li');
      li.className = 'empty';
      li.textContent = 'No scores yet — you could be first.';
      boardEl.appendChild(li);
      return;
    }
    board.forEach(function (row) {
      var li = document.createElement('li');
      if (mine && row.at === mine.at) li.className = 'is-you';
      var who = document.createElement('span');
      who.className = 'who';
      who.textContent = row.name;
      if (row.starter && sprites[row.starter]) {
        var im = document.createElement('img');
        im.src = 'assets/pokemon/' + row.starter + '.png';
        im.alt = row.starter;
        im.className = 'board-sprite';
        li.appendChild(im);
      }
      var pts = document.createElement('span');
      pts.className = 'pts';
      pts.textContent = row.score;
      li.appendChild(who);
      li.appendChild(pts);
      boardEl.appendChild(li);
    });
  }

  /* ---------- game ---------- */

  function reset() {
    foes = [];
    shots = [];
    blasts = [];
    motes = [];
    score = 0;
    hp = 100;
    wave = 1;
    waveTimer = 22000;
    spawnTimer = 600;
    lastShot = -9999;
    shake = 0;
    updateHud();
  }

  function updateHud() {
    waveEl.textContent = wave;
    scoreEl.textContent = score;
    hpEl.textContent = Math.max(0, Math.round(hp));
  }

  function spawnFoe() {
    // pick a point just outside the canvas and walk it toward the centre
    var edge = Math.floor(Math.random() * 4);
    var x, y;
    if (edge === 0) { x = Math.random() * W; y = -40; }
    else if (edge === 1) { x = W + 40; y = Math.random() * H; }
    else if (edge === 2) { x = Math.random() * W; y = H + 40; }
    else { x = -40; y = Math.random() * H; }

    var kind = FOES[Math.floor(Math.random() * Math.min(FOES.length, 2 + wave))];
    var tough = 1 + (wave - 1) * 0.22;
    foes.push({
      id: kind.id,
      x: x, y: y,
      hp: kind.hp * tough,
      max: kind.hp * tough,
      speed: kind.speed * (1 + (wave - 1) * 0.06),
      size: kind.size,
      points: kind.points,
      hitAt: -9999
    });
  }

  function fire() {
    if (!running) return;
    if (now - lastShot < starter.cooldown) return;
    lastShot = now;

    var dx = aim.x - CX, dy = aim.y - CY;
    var len = Math.hypot(dx, dy) || 1;
    var s = starter.shot;
    shots.push({
      x: CX + (dx / len) * 26,
      y: CY + (dy / len) * 26,
      vx: (dx / len) * s.speed,
      vy: (dy / len) * s.speed,
      born: now,
      hits: []            // pierce shots remember what they already damaged
    });
  }

  function damage(foe, amount) {
    foe.hp -= amount;
    foe.hitAt = now;
    if (foe.hp <= 0) {
      score += foe.points;
      for (var i = 0; i < 6; i++) {
        motes.push({
          x: foe.x, y: foe.y,
          vx: (Math.random() - 0.5) * 160,
          vy: (Math.random() - 0.5) * 160,
          born: now
        });
      }
      return true;
    }
    return false;
  }

  function update(dt) {
    var s = dt / 1000;
    if (shake > 0) shake -= dt / 30;

    // waves
    waveTimer -= dt;
    if (waveTimer <= 0) {
      wave++;
      waveTimer = 22000;
      updateHud();
    }

    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnFoe();
      spawnTimer = Math.max(420, 1500 - wave * 110);
    }

    // foes walk toward the centre
    for (var i = foes.length - 1; i >= 0; i--) {
      var f = foes[i];
      var dx = CX - f.x, dy = CY - f.y;
      var d = Math.hypot(dx, dy) || 1;
      f.x += (dx / d) * f.speed * s;
      f.y += (dy / d) * f.speed * s;

      if (d < 34) {                     // reached the middle
        hp -= 9;
        shake = 8;
        foes.splice(i, 1);
        updateHud();
        if (hp <= 0) return gameOver();
      }
    }

    // projectiles
    var cfg = starter.shot;
    for (var j = shots.length - 1; j >= 0; j--) {
      var p = shots[j];
      p.x += p.vx * s;
      p.y += p.vy * s;

      if (now - p.born > cfg.life ||
          p.x < -40 || p.x > W + 40 || p.y < -40 || p.y > H + 40) {
        shots.splice(j, 1);
        continue;
      }

      var spent = false;
      for (var k = foes.length - 1; k >= 0 && !spent; k--) {
        var t = foes[k];
        if (Math.hypot(p.x - t.x, p.y - t.y) > t.size / 2 + cfg.radius) continue;

        if (cfg.kind === 'pierce') {
          if (p.hits.indexOf(t) !== -1) continue;   // already went through this one
          p.hits.push(t);
          if (damage(t, cfg.damage)) foes.splice(k, 1);
          // keeps flying

        } else if (cfg.kind === 'blast') {
          blasts.push({ x: p.x, y: p.y, born: now, r: cfg.splash });
          shake = Math.max(shake, 4);
          for (var b = foes.length - 1; b >= 0; b--) {
            var near = foes[b];
            var dist = Math.hypot(p.x - near.x, p.y - near.y);
            if (dist <= cfg.splash + near.size / 4) {
              var amount = near === t ? cfg.damage + cfg.splashDamage : cfg.splashDamage;
              if (damage(near, amount)) foes.splice(b, 1);
            }
          }
          spent = true;

        } else {                                     // push
          if (damage(t, cfg.damage)) {
            foes.splice(k, 1);
          } else {
            var ang = Math.atan2(t.y - CY, t.x - CX);   // shove away from the centre
            t.x += Math.cos(ang) * cfg.knockback;
            t.y += Math.sin(ang) * cfg.knockback;
          }
          spent = true;
        }
      }
      if (spent) shots.splice(j, 1);
    }

    for (var m = motes.length - 1; m >= 0; m--) {
      var mo = motes[m];
      mo.x += mo.vx * s;
      mo.y += mo.vy * s;
      if (now - mo.born > 500) motes.splice(m, 1);
    }
    for (var e = blasts.length - 1; e >= 0; e--) {
      if (now - blasts[e].born > 300) blasts.splice(e, 1);
    }

    updateHud();
  }

  function gameOver() {
    running = false;
    cancelAnimationFrame(raf);
    lastScore = score;
    titleEl.textContent = 'Your post was overrun';
    textEl.textContent = 'You held ' + (wave > 1 ? wave + ' waves' : 'one wave') +
      ' and scored ' + score + '. Put your name on the board.';
    pickWrap.hidden = true;
    nameWrap.hidden = false;
    startBtn.textContent = 'Save score';
    overlay.hidden = false;
    nameInput.focus();
  }

  /* ---------- drawing ---------- */

  function draw() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);

    var g = ctx.createRadialGradient(CX, CY, 20, CX, CY, W * 0.6);
    g.addColorStop(0, '#f4faf4');
    g.addColorStop(1, '#e7efe8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    if (shake > 0) ctx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);

    // the ground you're defending
    ctx.strokeStyle = 'rgba(90,140,110,.30)';
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.arc(CX, CY, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // aim line
    if (running) {
      var adx = aim.x - CX, ady = aim.y - CY;
      var al = Math.hypot(adx, ady) || 1;
      ctx.strokeStyle = 'rgba(0,0,0,.10)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(CX + (adx / al) * 30, CY + (ady / al) * 30);
      ctx.lineTo(aim.x, aim.y);
      ctx.stroke();
    }

    blasts.forEach(function (b) {
      var k = (now - b.born) / 300;
      ctx.fillStyle = 'rgba(240,128,60,' + (0.35 * (1 - k)) + ')';
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * (0.5 + k * 0.6), 0, Math.PI * 2);
      ctx.fill();
    });

    foes.forEach(function (f) {
      drawSprite(f.id, f.x, f.y, f.size);
      if (now - f.hitAt < 120) {                 // flash when struck
        ctx.fillStyle = 'rgba(255,255,255,.55)';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      if (f.hp < f.max) {
        var w = f.size * 0.8;
        ctx.fillStyle = 'rgba(0,0,0,.14)';
        ctx.fillRect(f.x - w / 2, f.y + f.size / 2 - 2, w, 3);
        ctx.fillStyle = '#e0574f';
        ctx.fillRect(f.x - w / 2, f.y + f.size / 2 - 2, w * (f.hp / f.max), 3);
      }
    });

    // projectiles
    var cfg = starter ? starter.shot : null;
    shots.forEach(function (p) {
      if (!cfg) return;
      if (cfg.kind === 'pierce') {
        var a = Math.atan2(p.vy, p.vx);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(a);
        ctx.fillStyle = '#4c9c5e';
        ctx.beginPath();
        ctx.ellipse(0, 0, 13, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (cfg.kind === 'blast') {
        ctx.fillStyle = '#f0803c';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f7c948';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = '#5b9bd5';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.022, p.y - p.vy * 0.022);
        ctx.stroke();
      }
    });

    motes.forEach(function (m) {
      ctx.fillStyle = 'rgba(120,120,120,' + (1 - (now - m.born) / 500) + ')';
      ctx.fillRect(m.x, m.y, 3, 3);
    });

    if (starter) drawSprite(starter.id, CX, CY, 58);

    ctx.restore();
  }

  function loop(t) {
    now = t;
    var dt = Math.max(0, Math.min(50, t - last));
    last = t;
    update(dt);
    if (!running) return;
    draw();
    raf = requestAnimationFrame(loop);
  }

  /* ---------- flow ---------- */

  function buildPicker() {
    STARTERS.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'd-choice';
      b.setAttribute('data-id', s.id);

      var im = document.createElement('img');
      im.src = 'assets/pokemon/' + s.id + '.png';
      im.alt = s.name;
      b.appendChild(im);

      var n = document.createElement('b');
      n.textContent = s.name;
      b.appendChild(n);

      var mv = document.createElement('span');
      mv.className = 'move';
      mv.textContent = s.move;
      b.appendChild(mv);

      var bl = document.createElement('span');
      bl.className = 'blurb';
      bl.textContent = s.blurb;
      b.appendChild(bl);

      b.addEventListener('click', function () {
        starter = s;
        Array.prototype.forEach.call(pickWrap.querySelectorAll('.d-choice'), function (o) {
          o.classList.remove('is-chosen');
        });
        b.classList.add('is-chosen');
        startBtn.disabled = false;
        startBtn.textContent = 'Defend with ' + s.name;
      });

      pickWrap.appendChild(b);
    });
  }

  function start() {
    if (!starter) return;
    reset();
    overlay.hidden = true;
    running = true;
    last = performance.now();
    now = last;
    raf = requestAnimationFrame(loop);
  }

  function pause() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(raf);
    titleEl.textContent = 'Paused';
    textEl.textContent = 'Wave ' + wave + ', ' + score + ' points, ' +
      Math.max(0, Math.round(hp)) + ' HP left.';
    pickWrap.hidden = true;
    nameWrap.hidden = true;
    startBtn.textContent = 'Resume';
    startBtn.disabled = false;
    overlay.hidden = false;
  }

  startBtn.addEventListener('click', function () {
    if (!nameWrap.hidden) {                 // coming back from a loss
      var mine = saveScore(nameInput.value, lastScore, starter && starter.id);
      renderBoard(mine);
      nameWrap.hidden = true;
      pickWrap.hidden = false;
      titleEl.textContent = 'Elemental Defender';
      textEl.textContent = 'Pick a starter and hold the centre.';
      startBtn.textContent = starter ? 'Defend with ' + starter.name : 'Choose a starter';
      return;
    }
    start();
  });

  nameInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); startBtn.click(); }
  });

  function pointAt(clientX, clientY) {
    var r = canvas.getBoundingClientRect();
    aim.x = (clientX - r.left) * (W / r.width);
    aim.y = (clientY - r.top) * (H / r.height);
  }

  canvas.addEventListener('mousemove', function (e) { pointAt(e.clientX, e.clientY); });
  canvas.addEventListener('mousedown', function (e) { pointAt(e.clientX, e.clientY); fire(); });

  canvas.addEventListener('touchstart', function (e) {
    e.preventDefault();
    pointAt(e.touches[0].clientX, e.touches[0].clientY);
    fire();
  }, { passive: false });

  canvas.addEventListener('touchmove', function (e) {
    e.preventDefault();
    pointAt(e.touches[0].clientX, e.touches[0].clientY);
    fire();                                  // holding down keeps firing on mobile
  }, { passive: false });

  document.addEventListener('keydown', function (e) {
    if (e.code !== 'Space') return;
    var r = canvas.getBoundingClientRect();
    if (r.bottom < 40 || r.top > (window.innerHeight || 0) - 40) return;
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    e.preventDefault();
    running ? fire() : startBtn.click();
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) pause();
  });

  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) pause();
    }, { threshold: 0.25 }).observe(canvas);
  }

  /* ---------- boot ---------- */

  buildPicker();
  startBtn.disabled = true;
  renderBoard();
  starter = null;
  reset();
  draw();

  loadSprites().then(function () {
    renderBoard();
    draw();
  });
})();
