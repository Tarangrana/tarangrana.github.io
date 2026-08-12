/* Painting slideshow.
 *
 * The track slides horizontally rather than cross-fading, and advances on its
 * own at a slow pace. A clone of the first slide sits at the end so the loop
 * carries on forwards instead of rewinding past every slide.
 */
(function () {
  var root = document.getElementById('art-show');
  if (!root) return;

  var track = root.querySelector('.slide-track');
  var slides = Array.prototype.slice.call(track.querySelectorAll('.slide'));
  if (!slides.length) return;

  var prevBtn = root.querySelector('.slide-prev');
  var nextBtn = root.querySelector('.slide-next');
  var dotsWrap = root.querySelector('.slide-dots');

  var count = slides.length;
  var index = 0;
  var animating = false;
  var timer = null;
  var HOLD = 5200;          // time on each painting
  var GLIDE = 800;          // length of the slide itself

  var calm = window.matchMedia &&
             window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // clone the first slide onto the end so the last -> first move keeps going forward
  var clone = slides[0].cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  clone.classList.add('is-clone');
  track.appendChild(clone);

  var dots = slides.map(function (s, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'slide-dot';
    b.setAttribute('aria-label', 'Painting ' + (i + 1) + ' of ' + count);
    b.addEventListener('click', function () { stop(); go(i); });
    dotsWrap.appendChild(b);
    return b;
  });

  function imgAt(i) {
    var node = i === count ? clone : slides[i];
    return node ? node.querySelector('img') : null;
  }

  function load(i) {
    if (i < 0 || i > count) return;
    var img = imgAt(i);
    if (img && !img.getAttribute('src')) {
      img.setAttribute('src', img.getAttribute('data-src'));
    }
  }

  function place(animate) {
    track.style.transition = animate && !calm
      ? 'transform ' + GLIDE + 'ms cubic-bezier(.45,.05,.25,1)'
      : 'none';
    track.style.transform = 'translateX(' + (-index * 100) + '%)';
  }

  function paintDots() {
    var real = index % count;
    dots.forEach(function (d, n) { d.classList.toggle('is-active', n === real); });
  }

  function go(i) {
    if (animating) return;
    if (i < 0) {
      // jump to the clone with no animation, then glide back to the real last slide
      index = count;
      place(false);
      void track.offsetWidth;          // force the jump to apply before animating
      i = count - 1;
    }
    index = i;
    animating = true;
    place(true);
    paintDots();
    load(index);
    load(index + 1);
    load(index - 1);

    window.setTimeout(function () {
      if (index === count) {           // landed on the clone — reset to the real first
        index = 0;
        place(false);
      }
      animating = false;
    }, calm ? 0 : GLIDE);
  }

  function next() { go(index + 1 > count ? 1 : index + 1); }
  function prev() { go(index - 1); }

  function start() {
    if (calm || timer) return;
    timer = window.setInterval(next, HOLD);
  }

  function stop() {
    if (timer) { window.clearInterval(timer); timer = null; }
  }

  nextBtn.addEventListener('click', function () { stop(); next(); });
  prevBtn.addEventListener('click', function () { stop(); prev(); });

  // Arrow keys only while the slideshow has focus, so page scrolling is untouched.
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); prev(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stop(); next(); }
  });

  // don't slide out from under someone who is looking at one
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);

  var startX = null;
  track.addEventListener('touchstart', function (e) {
    stop();
    startX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); }
    startX = null;
  }, { passive: true });

  document.addEventListener('visibilitychange', function () {
    document.hidden ? stop() : start();
  });

  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      entries[0].isIntersecting ? start() : stop();
    }, { threshold: 0.25 }).observe(root);
  }

  load(0);
  load(1);
  load(count);
  place(false);
  paintDots();
})();
