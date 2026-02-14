(function () {
  'use strict';

  const HEART_SYMBOLS = ['❤️', '💕', '💗', '💖', '💘', '💝'];
  const VALID_USERNAME = 'basmala';
  const VALID_PASSWORD = 'i love you';
  const ERROR_MESSAGES = [
    "Oops! My heart says no... Try again, sweetheart! 💔"
  ];

  function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pickRandom(arr) {
    return arr[getRandomInt(0, arr.length - 1)];
  }

  /* ===== Dynamic floating hearts (both pages) ===== */
  function createFloatingHeart(container) {
    if (!container) return;
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.textContent = pickRandom(HEART_SYMBOLS);
    heart.style.left = getRandomInt(0, 100) + '%';
    heart.style.top = getRandomInt(0, 100) + '%';
    const tx = getRandomInt(-80, 80);
    const ty = getRandomInt(-120, -40);
    const tx2 = tx + getRandomInt(-40, 40);
    const ty2 = ty + getRandomInt(-60, 60);
    heart.style.setProperty('--tx', tx + 'px');
    heart.style.setProperty('--ty', ty + 'px');
    heart.style.setProperty('--tx2', tx2 + 'px');
    heart.style.setProperty('--ty2', ty2 + 'px');
    heart.style.animationDuration = (getRandomInt(8, 14)) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(heart);
    setTimeout(function () {
      if (heart.parentNode) heart.remove();
    }, 14000);
  }

  function spawnHeartsLoop(container, interval) {
    if (!container) return;
    createFloatingHeart(container);
    setInterval(function () {
      createFloatingHeart(container);
    }, interval || 600);
  }

  /* ===== Glowing particles (home only) ===== */
  function createParticles(container, count) {
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = getRandomInt(0, 100) + '%';
      p.style.top = getRandomInt(0, 100) + '%';
      p.style.animationDelay = Math.random() * 5 + 's';
      p.style.animationDuration = (10 + Math.random() * 10) + 's';
      container.appendChild(p);
    }
  }

  /* ===== Heart rain (home): add extra heart elements ===== */
  function createHeartRain(container, count) {
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const h = document.createElement('span');
      h.className = 'heart-rain-item';
      h.textContent = pickRandom(HEART_SYMBOLS);
      h.style.left = getRandomInt(0, 100) + '%';
      h.style.top = '-10%';
      h.style.animationDelay = Math.random() * 8 + 's';
      h.style.animationDuration = (6 + Math.random() * 4) + 's';
      h.style.fontSize = (14 + getRandomInt(0, 12)) + 'px';
      container.appendChild(h);
    }
  }

  /* ===== Page transition: fade in overlay then redirect ===== */
  function redirectWithTransition(url) {
    const overlay = document.getElementById('transition-overlay');
    if (overlay) {
      overlay.classList.add('fade-in');
      overlay.classList.remove('fade-out');
    }
    setTimeout(function () {
      window.location.href = url;
    }, 800);
  }

  /* ===== Login page ===== */
  function initLoginPage() {
    const form = document.getElementById('login-form');
    const errorEl = document.getElementById('error-message');
    const heartsContainer = document.getElementById('hearts-container');

    if (heartsContainer) spawnHeartsLoop(heartsContainer, 700);

    if (form && errorEl) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const username = (document.getElementById('username') || {}).value.trim();
        const password = (document.getElementById('password') || {}).value;

        if (username === VALID_USERNAME && password === VALID_PASSWORD) {
          errorEl.textContent = '';
          errorEl.classList.remove('shake');
          redirectWithTransition('home.html');
        } else {
          errorEl.textContent = pickRandom(ERROR_MESSAGES);
          errorEl.classList.add('shake');
          setTimeout(function () {
            errorEl.classList.remove('shake');
          }, 500);
        }
      });
    }
  }

  /* ===== Home page ===== */
  function initHomePage() {
    const heartsContainer = document.getElementById('hearts-container');
    const particlesContainer = document.getElementById('particles-container');
    const heartRainContainer = document.querySelector('.heart-rain');
    const overlay = document.getElementById('transition-overlay');
    const music = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');

    if (heartsContainer) spawnHeartsLoop(heartsContainer, 500);
    if (particlesContainer) createParticles(particlesContainer, 25);
    if (heartRainContainer) createHeartRain(heartRainContainer, 30);

    if (overlay) {
      overlay.classList.add('fade-out');
      overlay.classList.remove('fade-in');
    }

    if (music) {
      music.volume = 0.4;
      var played = false;
      function tryPlay() {
        if (played) return;
        var p = music.play();
        if (p && typeof p.then === 'function') {
          p.then(function () { played = true; }).catch(function () {});
        } else {
          played = true;
        }
      }
      tryPlay();
      document.body.addEventListener('click', tryPlay);
      document.body.addEventListener('keydown', tryPlay);
    }

    if (musicToggle && music) {
      musicToggle.addEventListener('click', function () {
        if (music.paused) {
          music.play();
          musicToggle.classList.remove('muted');
        } else {
          music.pause();
          musicToggle.classList.add('muted');
        }
      });
    }
  }

  /* ===== Route by page ===== */
  if (document.body.classList.contains('login-page')) {
    initLoginPage();
  }
  if (document.body.classList.contains('home-page')) {
    initHomePage();
  }
})();
