(() => {
  const screens = {
    welcome: document.getElementById("welcomeScreen"),
    intro: document.getElementById("introScreen"),
    album: document.getElementById("albumScreen"),
    letter: document.getElementById("letterScreen"),
    counter: document.getElementById("counterScreen"),
    quiz: document.getElementById("quizScreen"),
    final: document.getElementById("finalScreen")
  };

  const buttons = {
    start: document.getElementById("startBtn"),
    toAlbum: document.getElementById("goToAlbumBtn"),
    toLetter: document.getElementById("goToLetterBtn"),
    continueAfterLetter: document.getElementById("continueAfterLetterBtn"),
    toQuiz: document.getElementById("goToQuizBtn"),
    quizNext: document.getElementById("quizNextBtn"),
    quizRetry: document.getElementById("quizRetryBtn"),
    toFinal: document.getElementById("goToFinalBtn"),
    restart: document.getElementById("restartStoryBtn")
  };

  const topNav = document.getElementById("topNav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const floatingHeartsContainer = document.getElementById("floatingHearts");
  const envelopeContainer = document.getElementById("envelopeContainer");
  const letterPaper = document.getElementById("letterPaper");
  const letterHearts = document.getElementById("letterHearts");
  const finalHearts = document.getElementById("finalHearts");

  /* ================= BARRA DE NAVEGACIÓN SUPERIOR ================= */
  const setActiveNavLink = (targetKey) => {
    navLinks.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.target === targetKey);
    });
  };

  const unlockTopNav = () => {
    topNav?.classList.remove("hidden");
    document.body.classList.add("has-top-nav");
  };

  navLinks.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target;
      if (target) showScreen(target);
    });
  });

  /* ================= FASE 7: MÚSICA ================= */
  const bgMusic = document.getElementById("bgMusic");
  const musicWidget = document.getElementById("musicWidget");
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const musicStatus = document.getElementById("musicStatus");
  const musicIcon = document.getElementById("musicIcon");
  const musicVolume = document.getElementById("musicVolume");

  let userPausedManually = false;
  let firstGestureHandled = false;

  const updateMusicUI = (isPlaying) => {
    musicWidget?.classList.toggle("is-playing", isPlaying);
    musicToggleBtn?.setAttribute("aria-pressed", String(isPlaying));
    if (musicIcon) musicIcon.textContent = isPlaying ? "❚❚" : "♪";
    if (musicStatus) musicStatus.textContent = isPlaying ? "Pausar" : "Música";
  };

  const cleanupFirstGestureListeners = () => {
    firstGestureHandled = true;
    document.removeEventListener("pointerdown", handleFirstGesture, true);
    document.removeEventListener("keydown", handleFirstGesture, true);
  };

  const tryPlayMusic = async () => {
    if (!bgMusic || !bgMusic.paused) return;
    try {
      await bgMusic.play();
      userPausedManually = false;
      updateMusicUI(true);
    } catch {
      updateMusicUI(false);
    }
  };

  function handleFirstGesture() {
    if (firstGestureHandled) return;
    cleanupFirstGestureListeners();
    if (!userPausedManually) {
      tryPlayMusic();
    }
  }

  if (bgMusic && musicVolume) {
    bgMusic.volume = Number(musicVolume.value);
    musicVolume.addEventListener("input", () => {
      bgMusic.volume = Number(musicVolume.value);
    });
  }

  bgMusic?.addEventListener("play", () => updateMusicUI(true));
  bgMusic?.addEventListener("pause", () => updateMusicUI(false));
  bgMusic?.addEventListener("error", () => {
    musicWidget?.classList.remove("is-playing");
    if (musicStatus) musicStatus.textContent = "Sin audio";
  });

  // Intento inicial al cargar (si el navegador lo permite)
  tryPlayMusic();

  // Primer toque/tecla para iniciar sin bloquear pausas posteriores
  document.addEventListener("pointerdown", handleFirstGesture, true);
  document.addEventListener("keydown", handleFirstGesture, true);

  musicToggleBtn?.addEventListener("click", async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!bgMusic) return;

    cleanupFirstGestureListeners();

    if (!bgMusic.paused) {
      userPausedManually = true;
      bgMusic.pause();
      updateMusicUI(false);
    } else {
      userPausedManually = false;
      await tryPlayMusic();
    }
  });

  /* ================= FASE 4: SOBRE Y CARTA ================= */
  let isEnvelopeOpened = false;
  let openTimeoutId = null;
  let settleTimeoutId = null;

  const clearEnvelopeTimers = () => {
    window.clearTimeout(openTimeoutId);
    window.clearTimeout(settleTimeoutId);
    openTimeoutId = null;
    settleTimeoutId = null;
  };

  const prepareEnvelopeScreen = () => {
    if (!envelopeContainer || !letterPaper) return;
    clearEnvelopeTimers();

    if (isEnvelopeOpened) {
      envelopeContainer.classList.add("is-opening", "is-settled", "is-hidden");
      envelopeContainer.setAttribute("aria-expanded", "true");
      envelopeContainer.style.pointerEvents = "none";
      letterPaper.classList.add("is-visible");
      return;
    }

    envelopeContainer.classList.remove("is-opening", "is-settled", "is-hidden");
    envelopeContainer.setAttribute("aria-expanded", "false");
    envelopeContainer.style.pointerEvents = "auto";
    letterPaper.classList.remove("is-visible");
  };

  const spawnHeartBurst = (container, count = 8) => {
    if (!container) return;

    for (let i = 0; i < count; i += 1) {
      const heart = document.createElement("span");
      heart.className = "letter-mini-heart";
      heart.textContent = i % 2 === 0 ? "❤" : "♡";

      const onLeftMargin = i % 2 === 0;
      const horizontalPos = onLeftMargin
        ? Math.random() * 10
        : Math.random() * 10 + 88;

      heart.style.left = `${horizontalPos}%`;
      heart.style.top = `${Math.random() * 65 + 8}%`;
      heart.style.animationDelay = `${i * 110}ms`;

      container.appendChild(heart);
      heart.addEventListener("animationend", () => heart.remove(), { once: true });
    }
  };

  const openEnvelope = () => {
    if (isEnvelopeOpened || !envelopeContainer || !letterPaper) return;
    isEnvelopeOpened = true;

    clearEnvelopeTimers();
    envelopeContainer.classList.add("is-opening");
    envelopeContainer.setAttribute("aria-expanded", "true");
    envelopeContainer.style.pointerEvents = "none";

    openTimeoutId = window.setTimeout(() => {
      envelopeContainer.classList.add("is-settled");

      settleTimeoutId = window.setTimeout(() => {
        envelopeContainer.classList.add("is-hidden");
        letterPaper.classList.add("is-visible");
        spawnHeartBurst(letterHearts, 8);

        letterPaper.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      }, 360);
    }, 1100);
  };

  envelopeContainer?.addEventListener("click", openEnvelope);
  envelopeContainer?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openEnvelope();
    }
  });

  /* ================= FASE 5: CONTADOR DE TIEMPO JUNTOS ================= */
  const counterEls = {
    days: document.getElementById("daysCount"),
    hours: document.getElementById("hoursCount"),
    minutes: document.getElementById("minutesCount"),
    seconds: document.getElementById("secondsCount"),
    status: document.getElementById("counterStatus")
  };

  // 26 de noviembre de 2026 00:00:00 en Costa Rica (UTC-6)
  const ANNIVERSARY_MS = Date.parse("2026-11-26T00:00:00-06:00");
  let counterIntervalId = null;

  const formatTwoDigits = (num) => String(num).padStart(2, "0");

  const updateRelationshipCounter = () => {
    if (!counterEls.days || !counterEls.hours || !counterEls.minutes || !counterEls.seconds) {
      return;
    }

    const diffMs = Date.now() - ANNIVERSARY_MS;

    if (diffMs <= 0) {
      counterEls.days.textContent = "00";
      counterEls.hours.textContent = "00";
      counterEls.minutes.textContent = "00";
      counterEls.seconds.textContent = "00";
      if (counterEls.status) {
        counterEls.status.textContent = "Aún falta para el 26 de noviembre de 2026";
      }
      return;
    }

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    counterEls.days.textContent = formatTwoDigits(days);
    counterEls.hours.textContent = formatTwoDigits(hours);
    counterEls.minutes.textContent = formatTwoDigits(minutes);
    counterEls.seconds.textContent = formatTwoDigits(seconds);

    if (counterEls.status) {
      counterEls.status.textContent = "Desde el 26 de noviembre de 2026";
    }
  };

  const startRelationshipCounter = () => {
    updateRelationshipCounter();
    if (counterIntervalId !== null) return;
    counterIntervalId = window.setInterval(updateRelationshipCounter, 1000);
  };

  /* ================= FASE 6: PREGUNTAS SOBRE NOSOTROS ================= */
  const quizData = [
    {
      question: "¿Cuál fue uno de nuestros primeros momentos especiales?",
      options: [
        "Cuando empezamos a hablar y el tiempo voló",
        "Nuestra primera risa juntos",
        "El día en que nos hicimos novios"
      ],
      feedback: "Cada momento tiene un lugar especial en mi corazón ❤️"
    },
    {
      question: "¿Qué es lo que más nos gusta hacer juntos?",
      options: [
        "Reírnos de cualquier cosa",
        "Hablar y contarnos nuestro día",
        "Pasar tiempo juntos sin prisa"
      ],
      feedback: "Me pare cool, hagamolo"
    },
    {
      question: "¿Qué palabra describe mejor nuestro primer mes?",
      options: ["Especial", "Tierno", "Inolvidable"],
      feedback: "Y apenas estamos empezando."
    },
    {
      question: "¿Qué deseo para nuestros próximos meses?",
      options: [
        "Más fotos y recuerdos",
        "Seguir riendo igual de bonito",
        "Escribir muchos capítulos más juntos"
      ],
      feedback: "Apoko si? Na mentiras, TE AMO💕"
    }
  ];

  const quizEls = {
    progress: document.getElementById("quizProgress"),
    questionWrap: document.getElementById("quizQuestionWrap"),
    questionText: document.getElementById("quizQuestionText"),
    options: document.getElementById("quizOptions"),
    feedback: document.getElementById("quizFeedback"),
    resultWrap: document.getElementById("quizResultWrap"),
    resultText: document.getElementById("quizResultText")
  };

  let currentQuestionIndex = 0;

  const renderQuizQuestion = () => {
    const item = quizData[currentQuestionIndex];
    if (!item || !quizEls.questionText || !quizEls.options) return;

    quizEls.questionWrap?.classList.remove("hidden");
    quizEls.resultWrap?.classList.add("hidden");
    buttons.quizNext?.classList.add("hidden");

    if (quizEls.progress) {
      quizEls.progress.textContent = `Pregunta ${currentQuestionIndex + 1} de ${quizData.length}`;
    }

    quizEls.questionText.textContent = item.question;
    if (quizEls.feedback) quizEls.feedback.textContent = "";
    quizEls.options.innerHTML = "";

    item.options.forEach((optionText) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = optionText;

      btn.addEventListener("click", () => {
        const allBtns = quizEls.options.querySelectorAll(".quiz-option-btn");
        allBtns.forEach((b) => {
          b.disabled = true;
        });
        btn.classList.add("is-selected");

        if (quizEls.feedback) {
          quizEls.feedback.textContent = item.feedback;
        }

        if (buttons.quizNext) {
          buttons.quizNext.textContent =
            currentQuestionIndex === quizData.length - 1
              ? "Ver resultado"
              : "Siguiente pregunta";
          buttons.quizNext.classList.remove("hidden");
        }
      });

      quizEls.options.appendChild(btn);
    });
  };

  const resetQuiz = () => {
    currentQuestionIndex = 0;
    renderQuizQuestion();
  };

  buttons.quizNext?.addEventListener("click", () => {
    if (currentQuestionIndex < quizData.length - 1) {
      currentQuestionIndex += 1;
      renderQuizQuestion();
    } else {
      quizEls.questionWrap?.classList.add("hidden");
      quizEls.resultWrap?.classList.remove("hidden");
      if (quizEls.progress) quizEls.progress.textContent = "¡Completado!";
      if (quizEls.resultText) {
        quizEls.resultText.textContent =
          "No hay respuestas incorrectas cuando se trata de nosotros. Gracias por compartir este primer mes conmigo, Marian.";
      }
    }
  });

  buttons.quizRetry?.addEventListener("click", resetQuiz);

  /* ================= CORAZONES FLOTANTES ================= */
  const createFloatingHeart = () => {
    if (!floatingHeartsContainer) return;

    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.45 ? "❤" : "♡";

    const size = Math.floor(Math.random() * 14) + 14;
    const left = Math.random() * 100;
    const duration = Math.random() * 5 + 6;

    heart.style.left = `${left}%`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;

    floatingHeartsContainer.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
  };

  for (let i = 0; i < 6; i += 1) {
    window.setTimeout(createFloatingHeart, i * 450);
  }
  window.setInterval(createFloatingHeart, 1500);

  /* ================= NAVEGACIÓN ENTRE PANTALLAS ================= */
  function showScreen(targetKey) {
    const targetScreen = screens[targetKey];
    if (!targetScreen) return;

    Object.values(screens).forEach((screen) => {
      if (screen) screen.classList.remove("active");
    });

    targetScreen.classList.add("active");
    setActiveNavLink(targetKey);

    if (targetKey === "letter") {
      prepareEnvelopeScreen();
    } else if (targetKey === "counter") {
      startRelationshipCounter();
    } else if (targetKey === "quiz") {
      renderQuizQuestion();
    } else if (targetKey === "final") {
      unlockTopNav();
      spawnHeartBurst(finalHearts, 10);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  buttons.start?.addEventListener("click", () => showScreen("intro"));
  buttons.toAlbum?.addEventListener("click", () => showScreen("album"));
  buttons.toLetter?.addEventListener("click", () => showScreen("letter"));
  buttons.continueAfterLetter?.addEventListener("click", () => {
    spawnHeartBurst(letterHearts, 10);
    showScreen("counter");
  });
  buttons.toQuiz?.addEventListener("click", () => showScreen("quiz"));
  buttons.toFinal?.addEventListener("click", () => showScreen("final"));
  buttons.restart?.addEventListener("click", () => {
    unlockTopNav();
    showScreen("album");
  });

  prepareEnvelopeScreen();
  updateRelationshipCounter();

  window.addEventListener("beforeunload", () => {
    clearEnvelopeTimers();
    window.clearInterval(counterIntervalId);
    cleanupFirstGestureListeners();
  });

  /* ================= PWA: INSTALAR EN PANTALLA PRINCIPAL ================= */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }


})();
