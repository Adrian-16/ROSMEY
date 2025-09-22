// index.js — pega este archivo en la misma carpeta y enlázalo en el HTML (ya lo hice)
document.addEventListener('DOMContentLoaded', () => {

  // referencias (comprueba existencia antes de usar)
  const bgMusic = document.getElementById('bgMusic');

  const playMusicBtn = document.getElementById('playMusic');
  const showSurpriseBtn = document.getElementById('showSurprise');
  const makeRosesBtn = document.getElementById('makeRoses');
  const homeBtn = document.getElementById('homeBtn');
  const showMessageBtn = document.getElementById('showMessage');
  const fireworksBtn = document.getElementById('fireworksBtn');
  const changeBgBtn = document.getElementById('changeBg');
  const starsBtn = document.getElementById('starsBtn');
  const pawsBtn = document.getElementById('pawsBtn');
  const letterBtn = document.getElementById('letterBtn');
  const sweetBtn = document.getElementById('sweetBtn');
  const videoBtn = document.getElementById('videoBtn');

  const surpriseBox = document.getElementById('surpriseBox');
  const closeSurprise = document.getElementById('closeSurprise');

  const messageBox = document.getElementById('messageBox');
  const closeMessage = document.getElementById('closeMessage');

  const letterBox = document.getElementById('letterBox');
  const closeLetter = document.getElementById('closeLetter');

  const sweetBox = document.getElementById('sweetBox');
  const closeSweet = document.getElementById('closeSweet');

  const videoBox = document.getElementById('videoBox');
  const closeVideo = document.getElementById('closeVideo');
  const specialVideo = document.getElementById('specialVideo');

  // utilidad: mostrar/ocultar modal
  function openModal(el) {
    if (!el) return;
    el.style.display = 'block';
    el.setAttribute('aria-hidden','false');
  }
  function closeModal(el) {
    if (!el) return;
    el.style.display = 'none';
    el.setAttribute('aria-hidden','true');
  }

  // --- MÚSICA: toggle y actualizar texto del botón ---
  if (playMusicBtn && bgMusic) {
    function updateMusicBtn() {
      playMusicBtn.textContent = bgMusic.paused ? '🎶 Reproducir' : '⏸️ Pausar';
    }
    playMusicBtn.addEventListener('click', () => {
      if (bgMusic.paused) {
        bgMusic.play().catch(() => {
          // algunos browsers requieren interacción o muting; ya estamos en click, así que raro que falle
          console.warn('No se pudo reproducir el audio automáticamente.');
        });
      } else {
        bgMusic.pause();
      }
      updateMusicBtn();
    });
    // actualizar al finalizar carga
    bgMusic.addEventListener('play', updateMusicBtn);
    bgMusic.addEventListener('pause', updateMusicBtn);
    updateMusicBtn();
  }

  // --- SORPRESA ---
  if (showSurpriseBtn && surpriseBox) {
    showSurpriseBtn.addEventListener('click', () => openModal(surpriseBox));
    closeSurprise.addEventListener('click', () => closeModal(surpriseBox));
  }

  // --- MENSAJE ---
  if (showMessageBtn && messageBox) {
    showMessageBtn.addEventListener('click', () => openModal(messageBox));
    closeMessage.addEventListener('click', () => closeModal(messageBox));
  }

  // --- CARTA ---
  if (letterBtn && letterBox) {
    letterBtn.addEventListener('click', () => openModal(letterBox));
    closeLetter.addEventListener('click', () => closeModal(letterBox));
  }

  // --- DULCES ---
  if (sweetBtn && sweetBox) {
    sweetBtn.addEventListener('click', () => openModal(sweetBox));
    closeSweet.addEventListener('click', () => closeModal(sweetBox));
  }

  // --- VIDEO: abrir y reproducir automáticamente (manejo de promesas) ---
  if (videoBtn && videoBox && specialVideo && closeVideo) {
    videoBtn.addEventListener('click', () => {
      openModal(videoBox);
      // intentar reproducir; si falla por autoplay, silencia y reintenta
      specialVideo.currentTime = 0;
      specialVideo.muted = false; // preferimos sin mute; si falla, lo muteará el catch
      specialVideo.play().catch(() => {
        // reintentar con mute (algunos dispositivos requieren mute para autoplay)
        specialVideo.muted = true;
        specialVideo.play().catch(err => {
          console.warn('No se pudo iniciar el video de forma automática:', err);
        });
      });
    });

    closeVideo.addEventListener('click', () => {
      specialVideo.pause();
      specialVideo.currentTime = 0;
      specialVideo.muted = false;
      closeModal(videoBox);
    });
  }

  // --- INICIO (recargar) ---
  if (homeBtn) {
    homeBtn.addEventListener('click', () => location.reload());
  }

  // --- CAMBIAR FONDO (toggle entre dos estados) ---
  let bgToggle = 0;
  if (changeBgBtn) {
    changeBgBtn.addEventListener('click', () => {
      bgToggle = (bgToggle + 1) % 3;
      if (bgToggle === 0) {
        document.body.style.background = "linear-gradient(270deg, #fcd34d, #f59e0b, #fbbf24, #facc15)";
        document.body.style.backgroundSize = "800% 800%";
        document.body.style.animation = "bgMove 15s ease infinite";
      } else if (bgToggle === 1) {
        document.body.style.background = "url('flor.jpg') center/cover no-repeat fixed";
        document.body.style.animation = "none";
      } else {
        document.body.style.background = "linear-gradient(90deg, #a78bfa, #f472b6)";
        document.body.style.backgroundSize = "400% 400%";
        document.body.style.animation = "bgMove 12s ease infinite";
      }
    });
  }

  // --- CREAR ELEMENTOS QUE CAEN (rosas, estrellas, huellas, fuegos) ---
  function createFalling(icon, options = {}) {
    const el = document.createElement('div');
    el.className = 'fall';
    el.textContent = icon;
    // tamaño aleatorio
    const size = options.size ?? (18 + Math.random() * 18); // 18px - 36px
    el.style.fontSize = `${size}px`;
    // posición horizontal al azar sin salirse (un poco dentro del ancho)
    const margin = 24;
    const left = Math.max(margin, Math.random() * (window.innerWidth - margin));
    el.style.left = `${left}px`;
    // duración aleatoria
    const dur = (options.minDur ?? 3) + Math.random() * (options.varDur ?? 4); // 3s - 7s
    el.style.animationDuration = `${dur}s`;
    // rotación inicial aleatoria
    el.style.transform = `translateY(-10px) rotate(${Math.random()*40 - 20}deg)`;
    document.body.appendChild(el);

    // eliminar al terminar la animación
    el.addEventListener('animationend', () => {
      el.remove();
    });

    // fallback por si no se dispara animationend
    setTimeout(() => {
      if (el.parentElement) el.remove();
    }, (dur + 1) * 1000);
  }

  // rosas automáticas: caen continuamente
  const autoRosesInterval = setInterval(() => { createFalling('🌹', {minDur:4, varDur:4, size:22}); }, 900);

  // botones que generan ráfagas o iconos concretos
  if (makeRosesBtn) {
    makeRosesBtn.addEventListener('click', () => {
      for (let i=0;i<12;i++){
        setTimeout(()=> createFalling('🌹 🏵️', {minDur:3, varDur:4, size:18 + Math.random()*18}), i*90);
      }
    });
  }
  if (starsBtn) {
    starsBtn.addEventListener('click', () => {
      for (let i=0;i<18;i++){
        setTimeout(()=> createFalling('⭐ 🏵️', {minDur:2, varDur:4, size:16 + Math.random()*26}), i*60);
      }
    });
  }
  if (pawsBtn) {
    pawsBtn.addEventListener('click', () => {
      for (let i=0;i<16;i++){
        setTimeout(()=> createFalling('🐾', {minDur:3, varDur:3, size:18 + Math.random()*20}), i*80);
      }
    });
  }
  if (fireworksBtn) {
    fireworksBtn.addEventListener('click', () => {
      for (let i=0;i<26;i++){
        setTimeout(()=> createFalling('🎆', {minDur:2, varDur:4, size:20 + Math.random()*22}), i*50);
      }
    });
  }

  // --- limpieza al salir (por ejemplo si el usuario cierra modal) ---
  // (No es obligatorio, solo cuidado con intervalos si recargas la SPA.)
  window.addEventListener('beforeunload', () => {
    clearInterval(autoRosesInterval);
  });

});
