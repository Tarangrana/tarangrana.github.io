/* Who's That Pokemon? — silhouette quiz with a local leaderboard.
 *
 * Art comes from pokedex.js. Silhouettes are generated at runtime from whatever
 * that file provides (image or pixel art), so dropping in real sprites needs no
 * change here.
 */
(function () {
  var canvas = document.getElementById('q-canvas');
  if (!canvas || !window.POKEDEX) return;

  var ctx = canvas.getContext('2d');
  var W = 360, H = 240;
  var DPR = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = W * DPR;
  canvas.height = H * DPR;

  var roundEl = document.getElementById('q-round');
  var scoreEl = document.getElementById('q-score');
  var streakEl = document.getElementById('q-streak');
  var timerEl = document.getElementById('q-timer');
  var choicesEl = document.getElementById('q-choices');
  var feedbackEl = document.getElementById('q-feedback');
  var overlay = document.getElementById('q-overlay');
  var titleEl = document.getElementById('q-title');
  var textEl = document.getElementById('q-text');
  var startBtn = document.getElementById('q-start');
  var nameWrap = document.getElementById('q-name-wrap');
  var nameInput = document.getElementById('q-name');
  var boardEl = document.getElementById('q-board');

  var ROUNDS = 10;
  var ROUND_MS = 8000;
  var BOARD_KEY = 'whosthat-board';
  var BOARD_MAX = 8;

  var dex = [];            // entries usable this session
  var running = false, raf = null;
  var round, score, streak, answer, options, roundStart, revealing, lastScore;
  var silhouetteAlpha = 1;

  /* ---------- art ---------- */

  function drawPixel(entry, g, size, silhouette) {
    var rows = entry.px.length;
    var unit = size / rows;
    var ox = (W - size) / 2, oy = (H - size) / 2;
    for (var r = 0; r < rows; r++) {
      var line = entry.px[r];
      for (var c = 0; c < line.length; c++) {
        var ch = line[c];
        if (ch === '.') continue;
        g.fillStyle = silhouette ? '#1c2530' : entry.palette[ch];
        g.fillRect(ox + c * unit, oy + r * unit, unit + 0.5, unit + 0.5);
      }
    }
  }

  function drawImage(entry, g, size, silhouette) {
    var img = entry._img;
    var scale = Math.min(size / img.width, size / img.height);
    var w = img.width * scale, h = img.height * scale;
    var ox = (W - w) / 2, oy = (H - h) / 2;

    if (!silhouette) {
      g.drawImage(img, ox, oy, w, h);
      return;
    }
    // paint the image, then keep only its alpha as a flat colour
    var off = document.createElement('canvas');
    off.width = Math.max(1, Math.round(w));
    off.height = Math.max(1, Math.round(h));
    var og = off.getContext('2d');
    og.drawImage(img, 0, 0, off.width, off.height);
    og.globalCompositeOperation = 'source-in';
    og.fillStyle = '#1c2530';
    og.fillRect(0, 0, off.width, off.height);
    g.drawImage(off, ox, oy, w, h);
  }

  function render() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // soft stage backdrop
    var grad = ctx.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, H * 0.8);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(1, '#eef3f7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    if (!answer) return;
    var size = Math.min(W, H) * 0.78;

    if (silhouetteAlpha > 0.01) {
      ctx.globalAlpha = 1;
      if (answer._img) drawImage(answer, ctx, size, true);
      else drawPixel(answer, ctx, size, true);
    }
    if (silhouetteAlpha < 0.99) {
      ctx.globalAlpha = 1 - silhouetteAlpha;
      if (answer._img) drawImage(answer, ctx, size, false);
      else drawPixel(answer, ctx, size, false);
      ctx.globalAlpha = 1;
    }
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

  function saveScore(name, value) {
    var board = loadBoard();
    board.push({ name: cleanName(name), score: value, at: Date.now() });
    board.sort(function (a, b) { return b.score - a.score || a.at - b.at; });
    board = board.slice(0, BOARD_MAX);
    localStorage.setItem(BOARD_KEY, JSON.stringify(board));
    return board;
  }

  function renderBoard(highlightAt) {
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
      if (highlightAt && row.at === highlightAt) li.className = 'is-you';
      var n = document.createElement('span');
      n.className = 'who';
      n.textContent = row.name;
      var s = document.createElement('span');
      s.className = 'pts';
      s.textContent = row.score;
      li.appendChild(n);
      li.appendChild(s);
      boardEl.appendChild(li);
    });
  }

  /* ---------- rounds ---------- */

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nextRound() {
    round++;
    if (round > ROUNDS) return finish();

    roundEl.textContent = round;
    revealing = false;
    silhouetteAlpha = 1;
    feedbackEl.textContent = '';
    feedbackEl.className = 'q-feedback';

    var pool = shuffle(dex.slice());
    answer = pool[0];
    options = shuffle(pool.slice(0, Math.min(4, pool.length)));

    choicesEl.innerHTML = '';
    options.forEach(function (opt) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'button q-choice';
      b.textContent = opt.name;
      b.addEventListener('click', function () { answerWith(opt, b); });
      choicesEl.appendChild(b);
    });

    roundStart = performance.now();
    render();
  }

  function answerWith(pick, btn) {
    if (revealing || !running) return;
    revealing = true;

    var elapsed = performance.now() - roundStart;
    var left = Math.max(0, ROUND_MS - elapsed) / ROUND_MS;
    var correct = pick.id === answer.id;

    Array.prototype.forEach.call(choicesEl.children, function (b) {
      b.disabled = true;
      if (b.textContent === answer.name) b.classList.add('is-right');
    });

    if (correct) {
      var gained = 100 + Math.round(left * 60) + streak * 25;
      score += gained;
      streak++;
      feedbackEl.textContent = 'It’s ' + answer.name + '!  +' + gained;
      feedbackEl.className = 'q-feedback is-right';
    } else {
      if (btn) btn.classList.add('is-wrong');
      streak = 0;
      feedbackEl.textContent = 'It was ' + answer.name + '.';
      feedbackEl.className = 'q-feedback is-wrong';
    }

    scoreEl.textContent = score;
    streakEl.textContent = streak;
    setTimeout(function () { if (running) nextRound(); }, 1250);
  }

  function timeout() {
    if (revealing || !running) return;
    revealing = true;
    streak = 0;
    streakEl.textContent = streak;
    Array.prototype.forEach.call(choicesEl.children, function (b) {
      b.disabled = true;
      if (b.textContent === answer.name) b.classList.add('is-right');
    });
    feedbackEl.textContent = 'Out of time — it was ' + answer.name + '.';
    feedbackEl.className = 'q-feedback is-wrong';
    setTimeout(function () { if (running) nextRound(); }, 1250);
  }

  function finish() {
    running = false;
    cancelAnimationFrame(raf);
    lastScore = score;
    choicesEl.innerHTML = '';
    timerEl.style.width = '0%';

    titleEl.textContent = 'You scored ' + score;
    textEl.textContent = 'Add your name to the leaderboard.';
    nameWrap.hidden = false;
    startBtn.textContent = 'Save score';
    overlay.hidden = false;
    nameInput.focus();
  }

  function loop(t) {
    if (!running) return;
    if (!revealing && answer) {
      var left = Math.max(0, ROUND_MS - (t - roundStart));
      timerEl.style.width = (left / ROUND_MS * 100) + '%';
      if (left <= 0) timeout();
    }
    if (revealing && silhouetteAlpha > 0) {
      silhouetteAlpha = Math.max(0, silhouetteAlpha - 0.06);
      render();
    }
    raf = requestAnimationFrame(loop);
  }

  function start() {
    round = 0;
    score = 0;
    streak = 0;
    answer = null;
    scoreEl.textContent = 0;
    streakEl.textContent = 0;
    nameWrap.hidden = true;
    overlay.hidden = true;
    running = true;
    nextRound();
    raf = requestAnimationFrame(loop);
  }

  function pause() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(raf);
    choicesEl.innerHTML = '';
    titleEl.textContent = 'Paused';
    textEl.textContent = 'You were on round ' + round + ' with ' + score + ' points.';
    nameWrap.hidden = true;
    startBtn.textContent = 'Start over';
    overlay.hidden = false;
  }

  startBtn.addEventListener('click', function () {
    if (!nameWrap.hidden) {
      var board = saveScore(nameInput.value, lastScore);
      var mine = board.filter(function (r) { return r.score === lastScore; }).pop();
      renderBoard(mine && mine.at);
      nameWrap.hidden = true;
    }
    start();
  });

  nameInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); startBtn.click(); }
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

  function preload() {
    var jobs = window.POKEDEX.map(function (entry) {
      if (!entry.img) return Promise.resolve(entry.px ? entry : null);
      return new Promise(function (resolve) {
        var im = new Image();
        im.onload = function () { entry._img = im; resolve(entry); };
        // a missing image falls back to pixel art rather than breaking the game
        im.onerror = function () { resolve(entry.px ? entry : null); };
        im.src = entry.img;
      });
    });
    return Promise.all(jobs).then(function (list) {
      return list.filter(Boolean);
    });
  }

  renderBoard();
  render();

  preload().then(function (list) {
    dex = list;
    if (dex.length < 4) {
      titleEl.textContent = 'Pokédex is empty';
      textEl.textContent = 'Add at least four entries to pokedex.js to play.';
      startBtn.disabled = true;
    }
  });
})();
