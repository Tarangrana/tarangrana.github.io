/* Dragapult Drift — a 3D endless flyer.
 *
 * Dragapult hovers down a corridor while obstacles rush toward you. Move to
 * dodge, fire to clear the way.
 *
 * The model ships with four battle clips and no run cycle (Dragapult hovers
 * rather than runs), so they are used for what they actually are:
 *   waitA01    idle hover, always playing
 *   tokusyu01  special attack, fires when you shoot
 *   roar01     roar, plays when you crash
 *
 * three.js and the 2.8MB model are only fetched when the visitor presses Play,
 * so the rest of the page stays light.
 */
(function () {
  var host = document.getElementById('dp');
  if (!host) return;

  var canvasWrap = document.getElementById('dp-stage');
  var overlay = document.getElementById('dp-overlay');
  var titleEl = document.getElementById('dp-title');
  var textEl = document.getElementById('dp-text');
  var startBtn = document.getElementById('dp-start');
  var barWrap = document.getElementById('dp-loading');
  var bar = document.getElementById('dp-bar');
  var scoreEl = document.getElementById('dp-score');
  var speedEl = document.getElementById('dp-speed');

  var THREE = null, loaded = false, loading = false;
  var renderer, scene, camera, mixer, clips = {}, action = null;
  var player, playerBox, corridor, obstacles = [], darts = [], rings = [];
  var running = false, raf = null, lastT = 0;
  var score, dist, bonus, speed, spawnIn, dead, deadAt, lastFire, shake;
  var move = { x: 0, y: 0 };          // -1..1 input
  var pos = { x: 0, y: 0 };

  var LANE_X = 3.4, LANE_Y = 2.0;     // how far you can drift
  var SPAWN_Z = -70, KILL_Z = 8;

  var MODEL_FIT = 1.9;   // longest side of Dragapult, in world units
  var PLAYER_R = 0.62;   // hitbox radius — keep in step with MODEL_FIT or it
                         // feels like you are hit by nothing
  var FIRST_SPAWN = 1500;

  var calm = window.matchMedia &&
             window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- loading ---------- */

  function setBar(pct, label) {
    bar.style.width = Math.round(pct) + '%';
    if (label) textEl.textContent = label;
  }

  function boot() {
    if (loaded || loading) return Promise.resolve(loaded);
    loading = true;
    barWrap.hidden = false;
    startBtn.disabled = true;
    setBar(4, 'Loading the engine…');

    return import('./vendor/three.module.js')
      .then(function (mod) {
        THREE = mod;
        setBar(38, 'Loading Dragapult…');
        return import('./vendor/loaders/GLTFLoader.js');
      })
      .then(function (mod) {
        return new Promise(function (resolve, reject) {
          var loader = new mod.GLTFLoader();
          loader.load('assets/models/dragapult.glb', resolve,
            function (e) {
              if (e.lengthComputable) setBar(38 + (e.loaded / e.total) * 55);
            },
            reject);
        });
      })
      .then(function (gltf) {
        setBar(96, 'Almost there…');
        build(gltf);
        loaded = true;
        loading = false;
        barWrap.hidden = true;
        startBtn.disabled = false;
        return true;
      })
      .catch(function (err) {
        loading = false;
        barWrap.hidden = true;
        startBtn.disabled = false;
        titleEl.textContent = 'Could not load the game';
        textEl.textContent = 'The 3D model or engine failed to load. ' +
          (err && err.message ? err.message : '');
        return false;
      });
  }

  /* ---------- scene ---------- */

  function build(gltf) {
    var dim = stageSize();

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(dim.w, dim.h, false);
    renderer.domElement.id = 'dp-canvas';
    canvasWrap.insertBefore(renderer.domElement, overlay);

    scene = new THREE.Scene();
    scene.background = new THREE.Color('#0f1720');
    scene.fog = new THREE.Fog('#0f1720', 26, 62);

    camera = new THREE.PerspectiveCamera(52, dim.w / dim.h, 0.1, 200);
    camera.position.set(0, 1.4, 9.2);
    camera.lookAt(0, 0.6, -6);

    scene.add(new THREE.HemisphereLight('#cfe6ff', '#20303c', 1.5));
    var key = new THREE.DirectionalLight('#ffffff', 2.2);
    key.position.set(4, 8, 6);
    scene.add(key);
    var rim = new THREE.DirectionalLight('#7fd4ff', 1.4);
    rim.position.set(-6, 2, -8);
    scene.add(rim);

    // the model: centre it, scale it, face it away down the corridor
    player = gltf.scene;
    var box = new THREE.Box3().setFromObject(player);
    var size = new THREE.Vector3(); box.getSize(size);
    var centre = new THREE.Vector3(); box.getCenter(centre);
    var s = MODEL_FIT / Math.max(size.x, size.y, size.z);
    player.scale.setScalar(s);
    player.position.sub(centre.multiplyScalar(s));

    var holder = new THREE.Group();
    holder.add(player);
    holder.rotation.y = Math.PI;          // face down the corridor, away from camera
    var rig = new THREE.Group();
    rig.add(holder);
    rig.position.set(0, 0.6, 0);
    scene.add(rig);
    playerBox = rig;

    // animations
    mixer = new THREE.AnimationMixer(player);
    gltf.animations.forEach(function (clip) {
      var n = clip.name.toLowerCase();
      if (n.indexOf('waita') >= 0) clips.idle = clip;
      else if (n.indexOf('tokusyu') >= 0) clips.attack = clip;
      else if (n.indexOf('roar') >= 0) clips.roar = clip;
      else if (n.indexOf('buturi') >= 0) clips.hit = clip;
    });
    if (clips.idle) {
      action = mixer.clipAction(clips.idle);
      action.play();
    }

    // corridor: two rails of posts plus a floor grid, all scrolling toward you
    corridor = new THREE.Group();
    var railGeo = new THREE.BoxGeometry(0.18, 0.18, 2.2);
    var railMat = new THREE.MeshStandardMaterial({
      color: '#2f4a5c', emissive: '#12303f', roughness: .6, metalness: .1
    });
    for (var i = 0; i < 40; i++) {
      var z = -i * 3.2;
      [-6.2, 6.2].forEach(function (x) {
        var m = new THREE.Mesh(railGeo, railMat);
        m.position.set(x, -3.2, z);
        corridor.add(m);
      });
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(6.6, 0.05, 6, 24),
        new THREE.MeshBasicMaterial({ color: '#1d3a4a' })
      );
      ring.position.z = z;
      corridor.add(ring);
      rings.push(ring);
    }
    scene.add(corridor);

    var grid = new THREE.GridHelper(160, 60, '#1c3644', '#162a35');
    grid.position.y = -3.3;
    scene.add(grid);
    corridor.userData.grid = grid;

    window.addEventListener('resize', resize);
    requestAnimationFrame(resize);   // in case the layout settled after build
  }

  // One source of truth for the render size: the stage is locked to 760x460 in
  // CSS, so the drawing buffer must use that same ratio or the view stretches.
  function stageSize() {
    var w = Math.max(240, Math.round(canvasWrap.clientWidth || 760));
    return { w: w, h: Math.round(w * 460 / 760) };
  }

  function resize() {
    if (!renderer) return;
    var dim = stageSize();
    renderer.setSize(dim.w, dim.h, false);
    camera.aspect = dim.w / dim.h;
    camera.updateProjectionMatrix();
  }

  /* ---------- gameplay ---------- */

  var OBST = [
    { color: '#e0574f', r: 1.15 },
    { color: '#f2b134', r: 0.95 },
    { color: '#9b6fb8', r: 1.35 }
  ];

  function spawnObstacle() {
    var kind = OBST[Math.floor(Math.random() * OBST.length)];
    var geo = new THREE.IcosahedronGeometry(kind.r, 0);
    var mat = new THREE.MeshStandardMaterial({
      color: kind.color, roughness: .45, metalness: .15,
      emissive: kind.color, emissiveIntensity: .18
    });
    var m = new THREE.Mesh(geo, mat);
    m.position.set(
      (Math.random() * 2 - 1) * LANE_X,
      (Math.random() * 2 - 1) * LANE_Y + 0.6,
      SPAWN_Z
    );
    m.userData.r = kind.r;
    m.userData.spin = (Math.random() - .5) * 2;
    scene.add(m);
    obstacles.push(m);
  }

  function fire() {
    if (!running || dead) return;
    if (lastT - lastFire < 260) return;
    lastFire = lastT;

    var geo = new THREE.SphereGeometry(0.26, 10, 8);
    var mat = new THREE.MeshBasicMaterial({ color: '#7fe3ff' });
    var d = new THREE.Mesh(geo, mat);
    d.position.set(pos.x, pos.y + 0.6, -1.2);
    scene.add(d);
    darts.push(d);

    // play the special-attack clip once over the idle hover
    if (clips.attack && mixer) {
      var a = mixer.clipAction(clips.attack);
      a.reset();
      a.setLoop(THREE.LoopOnce, 1);
      a.clampWhenFinished = false;
      a.weight = 1;
      a.play();
    }
  }

  function crash() {
    dead = true;
    deadAt = lastT;
    shake = 1;
    if (clips.roar && mixer) {
      var a = mixer.clipAction(clips.roar);
      a.reset();
      a.setLoop(THREE.LoopOnce, 1);
      a.clampWhenFinished = true;
      a.play();
    }
  }

  function finish() {
    running = false;
    cancelAnimationFrame(raf);
    titleEl.textContent = 'You drifted ' + score + 'm';
    textEl.textContent = 'Dodge longer, shoot more, go again.';
    startBtn.textContent = 'Play again';
    startBtn.disabled = false;
    overlay.hidden = false;
    startBtn.focus();
  }

  function reset() {
    obstacles.forEach(function (o) { scene.remove(o); });
    darts.forEach(function (d) { scene.remove(d); });
    obstacles = [];
    darts = [];
    score = 0;
    dist = 0;
    bonus = 0;
    speed = 16;
    spawnIn = FIRST_SPAWN;
    dead = false;
    lastFire = -9999;
    shake = 0;
    pos.x = 0; pos.y = 0;
    move.x = 0; move.y = 0;
    scoreEl.textContent = 0;
    speedEl.textContent = Math.round(speed);
  }

  function update(dt) {
    var s = dt / 1000;

    if (!dead) {
      speed = Math.min(46, speed + s * 0.9);
      dist += speed * s;                     // keep the fraction; rounding per
      score = Math.floor(dist) + bonus;      // frame would floor it to zero
      scoreEl.textContent = score;
      speedEl.textContent = Math.round(speed);

      // drift toward the input, easing so it feels like flight not teleporting
      pos.x += (move.x * LANE_X - pos.x) * Math.min(1, s * 6);
      pos.y += (move.y * LANE_Y - pos.y) * Math.min(1, s * 6);
      playerBox.position.x = pos.x;
      playerBox.position.y = 0.6 + pos.y;
      playerBox.rotation.z = -pos.x * 0.10;
      playerBox.rotation.x = pos.y * 0.06;

      spawnIn -= dt;
      if (spawnIn <= 0) {
        spawnObstacle();
        spawnIn = Math.max(620, 1700 - speed * 20);
      }
    }

    // world rushes toward the camera
    var dz = speed * s;
    corridor.position.z += dz;
    if (corridor.position.z > 3.2) corridor.position.z -= 3.2;

    for (var i = obstacles.length - 1; i >= 0; i--) {
      var o = obstacles[i];
      o.position.z += dz;
      o.rotation.x += o.userData.spin * s;
      o.rotation.y += o.userData.spin * s * .7;

      if (o.position.z > KILL_Z) { scene.remove(o); obstacles.splice(i, 1); continue; }

      if (!dead) {
        var dx = o.position.x - pos.x;
        var dy = o.position.y - (0.6 + pos.y);
        var dzz = o.position.z - 0;
        if (Math.abs(dzz) < 1.4 &&
            Math.hypot(dx, dy) < o.userData.r + PLAYER_R) {
          crash();
        }
      }
    }

    for (var j = darts.length - 1; j >= 0; j--) {
      var d = darts[j];
      d.position.z -= (58 - speed * 0.3) * s;
      if (d.position.z < SPAWN_Z) { scene.remove(d); darts.splice(j, 1); continue; }

      for (var k = obstacles.length - 1; k >= 0; k--) {
        var t = obstacles[k];
        if (d.position.distanceTo(t.position) < t.userData.r + 0.4) {
          bonus += 12;
          score = Math.floor(dist) + bonus;
          scoreEl.textContent = score;
          scene.remove(t); obstacles.splice(k, 1);
          scene.remove(d); darts.splice(j, 1);
          break;
        }
      }
    }

    if (mixer) mixer.update(s);

    if (shake > 0) shake = Math.max(0, shake - s * 2);
    camera.position.x = (Math.random() - .5) * shake * 0.5;
    camera.position.y = 1.4 + (Math.random() - .5) * shake * 0.4;

    if (dead && lastT - deadAt > 1400) finish();
  }

  function loop(t) {
    var dt = Math.max(0, Math.min(50, t - lastT));
    lastT = t;
    update(dt);
    renderer.render(scene, camera);
    if (!running) return;
    raf = requestAnimationFrame(loop);
  }

  function start() {
    reset();
    overlay.hidden = true;
    running = true;
    lastT = performance.now();
    raf = requestAnimationFrame(loop);
  }

  function pause() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(raf);
    move.x = 0; move.y = 0;
    titleEl.textContent = 'Paused';
    textEl.textContent = score + 'm so far.';
    startBtn.textContent = 'Resume';
    startBtn.disabled = false;
    overlay.hidden = false;
  }

  /* ---------- input ---------- */

  startBtn.addEventListener('click', function () {
    if (!loaded) {
      boot().then(function (ok) {
        if (ok) {
          titleEl.textContent = 'Ready';
          textEl.textContent = 'Move to dodge, fire to clear the way.';
          startBtn.textContent = 'Start';
        }
      });
      return;
    }
    start();
  });

  var KEYS = {
    ArrowLeft: ['x', -1], a: ['x', -1], A: ['x', -1],
    ArrowRight: ['x', 1], d: ['x', 1], D: ['x', 1],
    ArrowUp: ['y', 1], w: ['y', 1], W: ['y', 1],
    ArrowDown: ['y', -1], s: ['y', -1], S: ['y', -1]
  };

  function onScreen() {
    var r = host.getBoundingClientRect();
    return r.bottom > 40 && r.top < (window.innerHeight || 0) - 40;
  }

  document.addEventListener('keydown', function (e) {
    if (!onScreen()) return;
    if (e.code === 'Space') {
      e.preventDefault();
      running ? fire() : startBtn.click();
      return;
    }
    var k = KEYS[e.key];
    if (k && running) { e.preventDefault(); move[k[0]] = k[1]; }
  });

  document.addEventListener('keyup', function (e) {
    var k = KEYS[e.key];
    if (k && move[k[0]] === k[1]) move[k[0]] = 0;
  });

  function steer(clientX, clientY) {
    var r = canvasWrap.getBoundingClientRect();
    move.x = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width - .5) * 2.2));
    move.y = Math.max(-1, Math.min(1, (.5 - (clientY - r.top) / r.height) * 2.2));
  }

  canvasWrap.addEventListener('mousemove', function (e) { if (running) steer(e.clientX, e.clientY); });
  canvasWrap.addEventListener('mousedown', function (e) {
    if (!running) return;
    steer(e.clientX, e.clientY);
    fire();
  });

  canvasWrap.addEventListener('touchstart', function (e) {
    if (!running) return;
    e.preventDefault();
    steer(e.touches[0].clientX, e.touches[0].clientY);
    fire();
  }, { passive: false });

  canvasWrap.addEventListener('touchmove', function (e) {
    if (!running) return;
    e.preventDefault();
    steer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) pause();
  });

  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) pause();
    }, { threshold: 0.25 }).observe(host);
  }

  if (calm) {
    textEl.textContent = 'This one is a 3D flyer with constant motion — ' +
      'start it only if that is comfortable for you.';
  }
})();
