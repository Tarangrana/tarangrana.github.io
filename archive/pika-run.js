/* Pika Run — an endless runner in the style of Chrome's offline dino game.
   Wild Pokemon attack from the right; dodge them and collect Poke Balls. */
(function () {
  var canvas = document.getElementById('canvas');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');

  // Logical drawing size stays 800x240; the backing store is scaled up for
  // retina displays so the sprite edges stay crisp.
  var W = canvas.width;
  var H = canvas.height;
  var GROUND = H - 34;
  var DPR = Math.min(3, window.devicePixelRatio || 1);
  canvas.width = W * DPR;
  canvas.height = H * DPR;

  var scoreEl = document.getElementById('score');
  var caughtEl = document.getElementById('caught');
  var bestEl = document.getElementById('best');
  var overlay = document.getElementById('overlay');
  var overlayTitle = document.getElementById('overlay-title');
  var overlayText = document.getElementById('overlay-text');
  var startBtn = document.getElementById('start');

  var YELLOW = '#f7d02c';
  var YELLOW_DK = '#e0a800';
  var CHEEK = '#e3564a';
  var BROWN = '#8b5a2b';
  var DARK = '#2e2a26';
  var BALL_RED = '#e3453a';
  var PURPLE = '#9b6fb8';
  var PURPLE_DK = '#7a5195';
  var BLUE = '#6d8fd4';
  var BLUE_DK = '#4a6bb0';
  var EMBER_OUT = '#ef7a34';
  var EMBER_IN = '#f7c948';

  var GRAVITY = 2400;
  var JUMP_V = -720;
  var BODY_W = 42;
  var BODY_H = 44;
  var DUCK_H = 26;
  var PLAYER_X = 62;

  var best = Number(localStorage.getItem('pikarun-best') || 0);
  bestEl.textContent = best;

  var running = false;
  var raf = null;
  var lastTime = 0;

  var y, vy, ducking, onGround, things, distance, speed, spawnIn, ballIn,
      runTime, score, caught, flash;

  // Skeleton's palette, mirrored from css/custom.css
  var C = { fg: '#222222', muted: '#777777', line: '#e1e1e1', bg: '#ffffff' };

  function colors() {
    return C;
  }

  function reset() {
    y = 0;
    vy = 0;
    ducking = false;
    onGround = true;
    things = [];
    distance = 0;
    runTime = 0;
    score = 0;
    caught = 0;
    speed = 330;
    spawnIn = 500;
    ballIn = 1100;
    flash = 0;
    scoreEl.textContent = 0;
    caughtEl.textContent = 0;
  }

  function playerBox() {
    var h = ducking && onGround ? DUCK_H : BODY_H;
    var w = ducking && onGround ? BODY_W + 8 : BODY_W;
    return { x: PLAYER_X, y: GROUND - y - h, w: w, h: h };
  }

  function clearAhead(x, w) {
    for (var i = 0; i < things.length; i++) {
      var t = things[i];
      if (x < t.x + t.w + 70 && x + w + 70 > t.x) return false;
    }
    return true;
  }

  function spawnObstacle() {
    // Never drop a threat on top of a Poke Ball — that turns a reward into a trap.
    if (!clearAhead(W + 20, 60)) {
      spawnIn = 220;
      return;
    }

    // Threats unlock as the run goes on: chargers, then flyers, then attacks.
    var r = Math.random();
    var flyersOn = runTime > 8000;
    var embersOn = runTime > 16000;

    if (embersOn && r < 0.26) {
      // a ranged attack — height decides whether you jump it or duck it
      var low = Math.random() < 0.5;
      things.push({
        kind: 'ember',
        x: W + 20,
        // high embers sit in the narrow band that clears a duck but not a stand
        y: low ? GROUND - 24 : GROUND - 52,
        w: 20, h: 20, vx: 130, t: 0
      });
    } else if (flyersOn && r < 0.58) {
      var high = Math.random() < 0.45;
      things.push({
        kind: 'flyer',
        x: W + 20,
        y: high ? GROUND - 78 : GROUND - 46,
        w: 34, h: 22, flap: 0
      });
    } else {
      var n = 1 + Math.floor(Math.random() * 2);
      things.push({
        kind: 'charger',
        x: W + 20,
        y: GROUND - 28,
        w: 34 * n - 4,
        h: 28,
        count: n, step: 0
      });
    }
  }

  function spawnBall() {
    // Mix of ground-level balls you grab while running and high ones you jump for.
    var high = Math.random() < 0.6;
    var by = high
      ? GROUND - 66 - Math.random() * 26
      : GROUND - 26;
    if (!clearAhead(W + 20, 22)) return;
    things.push({ kind: 'ball', x: W + 20, y: by, w: 22, h: 22, spin: 0 });
  }

  function jump() {
    if (!running) return;
    if (onGround) {
      vy = JUMP_V;
      onGround = false;
      ducking = false;
    }
  }

  function gameOver() {
    running = false;
    cancelAnimationFrame(raf);
    if (score > best) {
      best = score;
      localStorage.setItem('pikarun-best', String(best));
      bestEl.textContent = best;
    }
    overlayTitle.textContent = 'Fainted!';
    overlayText.textContent =
      'Caught ' + caught + (caught === 1 ? ' Poke Ball' : ' Poke Balls') +
      ' over ' + score + 'm. Press space to run again.';
    startBtn.textContent = 'Run again';
    overlay.hidden = false;
    startBtn.focus();
  }

  function update(dt) {
    var s = dt / 1000;
    runTime += dt;
    speed = 330 + Math.min(340, runTime / 42);
    distance += speed * s;
    if (flash > 0) flash -= dt;

    var next = Math.floor(distance / 14);
    if (next !== score) {
      score = next;
      scoreEl.textContent = score;
    }

    vy += GRAVITY * (ducking && !onGround ? 1.8 : 1) * s;
    y -= vy * s;
    if (y <= 0) {
      y = 0;
      vy = 0;
      onGround = true;
    } else {
      onGround = false;
    }

    spawnIn -= dt;
    if (spawnIn <= 0) {
      spawnObstacle();
      spawnIn = Math.max(420, (420 + Math.random() * 340) / speed * 1000);
    }

    ballIn -= dt;
    if (ballIn <= 0) {
      spawnBall();
      ballIn = 900 + Math.random() * 1100;
    }

    var p = playerBox();
    for (var i = things.length - 1; i >= 0; i--) {
      var t = things[i];
      t.x -= speed * s;
      if (t.kind === 'flyer') t.flap += dt;
      if (t.kind === 'charger') t.step += dt;
      if (t.kind === 'ball') t.spin += dt;
      if (t.kind === 'ember') {
        // fired at you, so it closes faster than the ground scrolls
        t.x -= t.vx * s;
        t.t += dt;
      }

      if (t.x + t.w < -30) {
        things.splice(i, 1);
        continue;
      }

      if (t.kind === 'ball') {
        // generous grab radius — collecting should feel good
        if (p.x + p.w > t.x - 2 && p.x < t.x + t.w + 2 &&
            p.y + p.h > t.y - 2 && p.y < t.y + t.h + 2) {
          things.splice(i, 1);
          caught++;
          caughtEl.textContent = caught;
          flash = 340;
        }
        continue;
      }

      // forgiving hitbox so near-misses read as misses
      if (p.x + p.w - 6 > t.x + 4 &&
          p.x + 6 < t.x + t.w - 4 &&
          p.y + p.h - 4 > t.y + 3 &&
          p.y + 4 < t.y + t.h - 3) {
        gameOver();
        return;
      }
    }
  }

  /* ---------- drawing ---------- */

  function drawPlayer() {
    var p = playerBox();
    var duck = ducking && onGround;
    var bob = onGround && !duck ? Math.sin(runTime / 55) * 1.2 : 0;

    ctx.save();
    ctx.translate(p.x, p.y + bob);

    var w = p.w;
    var h = p.h;

    // geometry: big head over a small body, Pikachu-style proportions
    var headR = duck ? w * 0.27 : w * 0.32;
    var headX = duck ? w * 0.66 : w * 0.59;
    var headY = duck ? h * 0.36 : h * 0.31;
    var bodyX = duck ? w * 0.38 : w * 0.40;
    var bodyY = duck ? h * 0.70 : h * 0.74;
    var bodyRX = duck ? w * 0.32 : w * 0.33;
    var bodyRY = duck ? h * 0.28 : h * 0.27;

    ctx.lineJoin = 'round';
    ctx.strokeStyle = DARK;
    ctx.lineWidth = 1.6;

    /* tail — lightning bolt sweeping up and back, brown where it joins */
    ctx.save();
    ctx.translate(bodyX - bodyRX * 0.8, bodyY - bodyRY * 0.35);
    if (duck) ctx.rotate(0.45);
    ctx.beginPath();
    ctx.moveTo(1, 3);
    ctx.lineTo(-9, -6);
    ctx.lineTo(-4, -7);
    ctx.lineTo(-15, -20);
    ctx.lineTo(-12, -7);
    ctx.lineTo(-17, -9);
    ctx.lineTo(-7, 6);
    ctx.closePath();
    ctx.fillStyle = YELLOW;
    ctx.fill();
    ctx.stroke();
    // small brown patch at the base only
    ctx.beginPath();
    ctx.moveTo(1, 3);
    ctx.lineTo(-5, -2);
    ctx.lineTo(-7, 6);
    ctx.closePath();
    ctx.fillStyle = BROWN;
    ctx.fill();
    ctx.restore();

    /* ears — long, swept up and back, black tips (behind the head) */
    drawEar(headX - headR * 0.42, headY - headR * 0.62,
            duck ? -2.70 : -2.25, duck ? 26 : 30);
    drawEar(headX + headR * 0.30, headY - headR * 0.80,
            duck ? -2.40 : -1.72, duck ? 24 : 27);

    /* back leg — tucked under the body */
    ctx.fillStyle = YELLOW_DK;
    var stepA = onGround && !duck ? (Math.floor(runTime / 90) % 2 === 0 ? 4 : 0) : 1;
    ctx.beginPath();
    ctx.ellipse(bodyX - bodyRX * 0.55, h - 4 - stepA, 6.5, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    /* body */
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.ellipse(bodyX, bodyY, bodyRX, bodyRY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // two brown back stripes, clipped to the body
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(bodyX, bodyY, bodyRX, bodyRY, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = BROWN;
    ctx.globalAlpha = 0.9;
    ctx.fillRect(bodyX - bodyRX, bodyY - bodyRY * 0.6, bodyRX * 0.7, 3);
    ctx.fillRect(bodyX - bodyRX, bodyY + bodyRY * 0.05, bodyRX * 0.55, 3);
    ctx.globalAlpha = 1;
    ctx.restore();

    /* head */
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.arc(headX, headY, headR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    /* face */
    // cheek
    ctx.fillStyle = CHEEK;
    ctx.beginPath();
    ctx.arc(headX + headR * 0.12, headY + headR * 0.42, headR * 0.30, 0, Math.PI * 2);
    ctx.fill();

    // eye
    ctx.fillStyle = DARK;
    ctx.beginPath();
    ctx.arc(headX + headR * 0.46, headY - headR * 0.14, headR * 0.20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(headX + headR * 0.52, headY - headR * 0.22, headR * 0.078, 0, Math.PI * 2);
    ctx.fill();

    // nose + mouth
    ctx.fillStyle = DARK;
    ctx.beginPath();
    ctx.arc(headX + headR * 0.92, headY + headR * 0.10, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = DARK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(headX + headR * 0.60, headY + headR * 0.34);
    ctx.quadraticCurveTo(headX + headR * 0.78, headY + headR * 0.52,
                         headX + headR * 0.94, headY + headR * 0.33);
    ctx.stroke();
    ctx.lineWidth = 1.6;

    /* front arm */
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.ellipse(bodyX + bodyRX * 0.78, bodyY - bodyRY * 0.10, 4.5, 3.5,
                onGround ? -0.5 : -1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    /* front leg — overlaps the body so it reads as attached */
    ctx.fillStyle = YELLOW;
    var stepB = onGround && !duck ? (Math.floor(runTime / 90) % 2 === 0 ? 0 : 4) : 3;
    ctx.beginPath();
    ctx.ellipse(bodyX + bodyRX * 0.45, h - 4 - stepB, 6.5, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function drawEar(x, y, angle, len) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    var base = 8;
    ctx.beginPath();
    ctx.moveTo(0, base / 2);
    ctx.lineTo(0, -base / 2);
    ctx.lineTo(len, -base * 0.42);
    ctx.lineTo(len, base * 0.42);
    ctx.closePath();
    ctx.fillStyle = YELLOW;
    ctx.fill();
    ctx.stroke();
    // black tip
    ctx.beginPath();
    ctx.moveTo(len * 0.66, -base * 0.45);
    ctx.lineTo(len, -base * 0.42);
    ctx.lineTo(len, base * 0.42);
    ctx.lineTo(len * 0.66, base * 0.45);
    ctx.closePath();
    ctx.fillStyle = DARK;
    ctx.fill();
    ctx.restore();
  }

  function drawBall(t, c) {
    var cx = t.x + t.w / 2;
    var cy = t.y + t.h / 2;
    var r = t.w / 2;
    var wobble = Math.sin(t.spin / 260) * 2;

    ctx.save();
    ctx.translate(cx, cy + wobble);

    // white bottom
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    // red top
    ctx.fillStyle = BALL_RED;
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    // band + outline
    ctx.strokeStyle = DARK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r, 0);
    ctx.lineTo(r, 0);
    ctx.stroke();
    // centre button
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.restore();
  }

  /* Wild Pokemon come at you from the right, so they all face left. */

  function drawCharger(t) {
    for (var i = 0; i < t.count; i++) {
      var x = t.x + i * 34;
      var b = t.y + t.h;
      var run = Math.floor((t.step + i * 60) / 100) % 2 === 0;

      ctx.lineJoin = 'round';
      ctx.strokeStyle = DARK;
      ctx.lineWidth = 1.5;

      // tail, curling up behind
      ctx.strokeStyle = PURPLE_DK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(x + 26, b - 13);
      ctx.quadraticCurveTo(x + 36, b - 16, x + 33, b - 26);
      ctx.stroke();
      ctx.strokeStyle = DARK;
      ctx.lineWidth = 1.5;

      // back legs
      ctx.fillStyle = PURPLE_DK;
      ctx.beginPath();
      ctx.ellipse(x + 22, b - 3, 5, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // body
      ctx.fillStyle = PURPLE;
      ctx.beginPath();
      ctx.ellipse(x + 17, b - 11, 13, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // head
      ctx.beginPath();
      ctx.arc(x + 7, b - 15, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // ears
      ctx.beginPath();
      ctx.moveTo(x + 4, b - 20);
      ctx.lineTo(x + 1, b - 30);
      ctx.lineTo(x + 9, b - 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 10, b - 21);
      ctx.lineTo(x + 13, b - 29);
      ctx.lineTo(x + 15, b - 19);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // face — angry eye and an open mouth with a tooth
      ctx.fillStyle = DARK;
      ctx.beginPath();
      ctx.arc(x + 5, b - 17, 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + 1, b - 13);
      ctx.lineTo(x + 8, b - 12);
      ctx.lineTo(x + 3, b - 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.moveTo(x + 3, b - 12.5);
      ctx.lineTo(x + 5.5, b - 12);
      ctx.lineTo(x + 3.5, b - 10);
      ctx.closePath();
      ctx.fill();

      // front legs, alternating
      ctx.fillStyle = PURPLE;
      ctx.beginPath();
      ctx.ellipse(x + 10, b - 3, 5, 3.5, run ? -0.4 : 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  function drawFlyer(t) {
    var up = Math.floor(t.flap / 120) % 2 === 0;
    var cx = t.x + 17;
    var cy = t.y + 11;

    ctx.lineJoin = 'round';
    ctx.strokeStyle = DARK;
    ctx.lineWidth = 1.5;

    // wings
    ctx.fillStyle = BLUE_DK;
    ctx.beginPath();
    ctx.moveTo(cx - 2, cy);
    if (up) {
      ctx.quadraticCurveTo(cx - 8, cy - 18, cx - 20, cy - 13);
      ctx.quadraticCurveTo(cx - 13, cy - 6, cx - 4, cy + 3);
    } else {
      ctx.quadraticCurveTo(cx - 8, cy + 16, cx - 20, cy + 12);
      ctx.quadraticCurveTo(cx - 13, cy + 5, cx - 4, cy - 2);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 2, cy);
    if (up) {
      ctx.quadraticCurveTo(cx + 8, cy - 17, cx + 19, cy - 12);
      ctx.quadraticCurveTo(cx + 12, cy - 5, cx + 4, cy + 3);
    } else {
      ctx.quadraticCurveTo(cx + 8, cy + 15, cx + 19, cy + 11);
      ctx.quadraticCurveTo(cx + 12, cy + 4, cx + 4, cy - 2);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // body
    ctx.fillStyle = BLUE;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 8, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // ears
    ctx.beginPath();
    ctx.moveTo(cx - 4, cy - 5);
    ctx.lineTo(cx - 6, cy - 12);
    ctx.lineTo(cx - 1, cy - 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 1, cy - 6);
    ctx.lineTo(cx + 4, cy - 12);
    ctx.lineTo(cx + 5, cy - 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // eyes, facing the player
    ctx.fillStyle = DARK;
    ctx.beginPath();
    ctx.arc(cx - 4, cy, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx - 4, cy + 4, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawEmber(t) {
    var cx = t.x + t.w / 2;
    var cy = t.y + t.h / 2;
    var flick = Math.sin(t.t / 45) * 1.6;

    // trailing flame, stretched out behind
    ctx.fillStyle = EMBER_OUT;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(cx + 6, cy - 6 + flick);
    ctx.quadraticCurveTo(cx + 26, cy - 3, cx + 34, cy + flick * 0.5);
    ctx.quadraticCurveTo(cx + 26, cy + 3, cx + 6, cy + 6 - flick);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    // outer flame
    ctx.fillStyle = EMBER_OUT;
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
    // inner core
    ctx.fillStyle = EMBER_IN;
    ctx.beginPath();
    ctx.arc(cx - 1, cy + flick * 0.3, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawThing(t, c) {
    if (t.kind === 'ball') return drawBall(t, c);
    if (t.kind === 'charger') return drawCharger(t);
    if (t.kind === 'flyer') return drawFlyer(t);
    if (t.kind === 'ember') return drawEmber(t);
  }

  function draw() {
    var c = colors();
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);

    ctx.strokeStyle = c.line;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, GROUND + 0.5);
    ctx.lineTo(W, GROUND + 0.5);
    ctx.stroke();

    ctx.fillStyle = c.line;
    for (var i = 0; i < 14; i++) {
      var px = (i * 137 - distance * 0.9) % (W + 60);
      if (px < -30) px += W + 60;
      ctx.fillRect(px, GROUND + 7 + (i % 3) * 5, (i % 4) + 3, 2);
    }

    for (var j = 0; j < things.length; j++) drawThing(things[j], c);
    drawPlayer();

    // brief "+1" when a ball is caught
    if (flash > 0) {
      ctx.globalAlpha = Math.min(1, flash / 220);
      ctx.fillStyle = c.fg;
      ctx.font = '600 15px -apple-system, Helvetica, Arial, sans-serif';
      ctx.fillText('+1', PLAYER_X + 46, GROUND - 62 - (340 - flash) * 0.05);
      ctx.globalAlpha = 1;
    }
  }

  function loop(now) {
    var dt = Math.min(50, now - lastTime);
    lastTime = now;
    update(dt);
    if (!running) return;
    draw();
    raf = requestAnimationFrame(loop);
  }

  function start() {
    reset();
    overlay.hidden = true;
    running = true;
    lastTime = performance.now();
    raf = requestAnimationFrame(loop);
  }

  function pause() {
    if (!running) return;
    running = false;
    ducking = false;
    cancelAnimationFrame(raf);
    overlayTitle.textContent = 'Paused';
    overlayText.textContent = score + 'm, ' + caught + ' caught.';
    startBtn.textContent = 'Resume run';
    overlay.hidden = false;
  }

  /* ---------- input ---------- */

  startBtn.addEventListener('click', start);

  // Checked live rather than cached, so loading straight to #play (where the
  // observer's first callback can be stale) still leaves the keys working.
  function onScreen() {
    var r = canvas.getBoundingClientRect();
    return r.bottom > 40 && r.top < (window.innerHeight || 0) - 40;
  }

  function canTakeKeys() {
    return onScreen() && (running || !overlay.hidden);
  }

  document.addEventListener('keydown', function (e) {
    var isJump = e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w';
    var isDuck = e.key === 'ArrowDown' || e.key === 's';
    if (!isJump && !isDuck) return;
    if (!canTakeKeys()) return;
    if (document.activeElement && document.activeElement.tagName === 'A') return;

    e.preventDefault();
    if (isJump) {
      if (running) jump();
      else start();
    } else if (running) {
      ducking = true;
    }
  });

  document.addEventListener('keyup', function (e) {
    if (e.key === 'ArrowDown' || e.key === 's') ducking = false;
  });

  canvas.addEventListener('mousedown', function () {
    if (running) jump();
    else start();
  });

  canvas.addEventListener('touchstart', function (e) {
    e.preventDefault();
    if (running) jump();
    else start();
  }, { passive: false });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) pause();
  });

  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) pause();
    }, { threshold: 0.25 }).observe(canvas);
  }

  reset();
  draw();
})();
