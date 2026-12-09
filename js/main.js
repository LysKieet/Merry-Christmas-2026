/**
 * ============================================================================
 * LOGIC TƯƠNG TÁC CHÍNH - CHRISTMAS DAY 2026
 * ============================================================================
 */
(function () {
  "use strict";

  const cfg = window.CHRISTMAS_CONFIG || {};

  // Helper thay thế biến {recipientName}, {senderName}, {days}
  function formatTemplate(template, vars) {
    if (!template) return "";
    return Object.keys(vars).reduce((str, key) => {
      return str.replace(new RegExp("\\{" + key + "\\}", "g"), vars[key]);
    }, template);
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  }

  /* --------------------------------------------------------------------------
     1. ĐỔ DỮ LIỆU TỪ CONFIG.JS VÀO GIAO DIỆN
  -------------------------------------------------------------------------- */
  const recipient = cfg.recipientName || "Em yêu";
  const sender = cfg.senderName || "Anh";
  const templateVars = { recipientName: recipient, senderName: sender };

  document.title = `Merry Christmas, ${recipient} • 2026`;

  // Welcome Gate
  setText("gate-eyebrow", cfg.welcome?.eyebrow);
  setText("gate-message", formatTemplate(cfg.welcome?.messageTemplate, templateVars));
  setText("gate-btn-text", cfg.welcome?.buttonText);
  setText("gate-subnote", cfg.welcome?.subNote);

  // Hero
  setText("hero-badge", cfg.hero?.badge);
  setText("hero-title", formatTemplate(cfg.hero?.titleTemplate, templateVars));
  setText("hero-subtitle", cfg.hero?.subtitle);
  setText("countdown-label", cfg.hero?.countdownTitle);
  setText("arrived-title", cfg.hero?.christmasPassedTitle);
  setText("arrived-sub", cfg.hero?.christmasPassedSub);
  setText("scroll-hint-text", cfg.hero?.scrollHint);

  // Love Days Counter (tính số ngày bên nhau từ loveStartDate đến hiện tại)
  function updateLoveDays() {
    const startStr = cfg.loveStartDate || "2024-05-14";
    const parts = startStr.split("-").map(Number);
    const startDate = parts.length === 3
      ? new Date(parts[0], parts[1] - 1, parts[2])
      : new Date(startStr);
    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffMs = todayMidnight.getTime() - startDate.getTime();
    const days = Math.max(1, Math.floor(diffMs / 86400000) + 1);
    setText("love-days-text", formatTemplate(cfg.hero?.loveCounterTemplate || "Chúng ta đã bên nhau {days} ngày", { days }));
  }
  updateLoveDays();

  // Countdown đến 00:00 ngày 25/12/2026
  const cdDaysEl = document.getElementById("cd-days");
  const cdHoursEl = document.getElementById("cd-hours");
  const cdMinutesEl = document.getElementById("cd-minutes");
  const cdSecondsEl = document.getElementById("cd-seconds");
  const countdownGrid = document.getElementById("countdown-grid");
  const countdownArrived = document.getElementById("countdown-arrived");
  const countdownLabel = document.getElementById("countdown-label");
  const targetTime = new Date(cfg.christmasDate || "2026-12-25T00:00:00").getTime();

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      if (countdownGrid) countdownGrid.classList.add("hidden");
      if (countdownLabel) countdownLabel.classList.add("hidden");
      if (countdownArrived) countdownArrived.classList.remove("hidden");
      return false;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    if (cdDaysEl) cdDaysEl.textContent = pad2(days);
    if (cdHoursEl) cdHoursEl.textContent = pad2(hours);
    if (cdMinutesEl) cdMinutesEl.textContent = pad2(minutes);
    if (cdSecondsEl) cdSecondsEl.textContent = pad2(seconds);
    return true;
  }

  if (updateCountdown()) {
    setInterval(updateCountdown, 1000);
  }

  // Love Letter Content
  setText("letter-eyebrow", cfg.letter?.sectionEyebrow);
  setText("letter-section-title", cfg.letter?.sectionTitle);
  setText("letter-section-subtitle", cfg.letter?.sectionSubtitle);
  setText("wax-seal-symbol", cfg.letter?.sealMonogram || "♥");
  setText("envelope-hint", cfg.letter?.hintText);
  setText("close-letter-btn", cfg.letter?.closeButtonText);
  setText("letter-date", cfg.letter?.dateLabel);
  setText("letter-salutation", formatTemplate(cfg.letter?.salutationTemplate, templateVars));
  setText("letter-closing", cfg.letter?.closing);
  setText("letter-signature", formatTemplate(cfg.letter?.signatureTemplate, templateVars));

  const letterBodyEl = document.getElementById("letter-body");
  if (letterBodyEl && Array.isArray(cfg.letter?.paragraphs)) {
    letterBodyEl.innerHTML = "";
    cfg.letter.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      letterBodyEl.appendChild(p);
    });
  }

  // Memories Header & Footer
  setText("memories-eyebrow", cfg.memoriesSection?.eyebrow);
  setText("memories-title", cfg.memoriesSection?.title);
  setText("memories-subtitle", cfg.memoriesSection?.subtitle);
  setText("mobile-swipe-hint", cfg.memoriesSection?.mobileSwipeHint);
  setText("vouchers-eyebrow", cfg.vouchersSection?.eyebrow);
  setText("vouchers-title", cfg.vouchersSection?.title);
  setText("vouchers-subtitle", cfg.vouchersSection?.subtitle);
  setText("footer-main", formatTemplate(cfg.footer?.textTemplate, templateVars));
  setText("footer-sub", cfg.footer?.subtext);

  /* --------------------------------------------------------------------------
     2. TRÌNH PHÁT NHẠC NỀN & WELCOME GIFT GATE
  -------------------------------------------------------------------------- */
  const audioEl = document.getElementById("bg-music");
  const musicPlayerEl = document.getElementById("music-player");
  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const musicTitleEl = document.getElementById("music-title");
  const musicStatusEl = document.getElementById("music-status");

  if (musicTitleEl && cfg.music?.title) {
    musicTitleEl.textContent = cfg.music.title;
  }
  if (audioEl && cfg.music?.src) {
    audioEl.src = cfg.music.src;
    audioEl.volume = typeof cfg.music.volume === "number" ? cfg.music.volume : 0.45;
  }

  let isMusicPlaying = false;

  function syncMusicUI(playing) {
    isMusicPlaying = playing;
    if (musicPlayerEl) {
      musicPlayerEl.classList.toggle("is-playing", playing);
    }
    if (musicToggleBtn) {
      musicToggleBtn.setAttribute("aria-pressed", String(playing));
    }
    if (musicStatusEl) {
      musicStatusEl.textContent = playing ? "Đang phát • Giáng Sinh" : "Chạm để phát nhạc";
    }
  }

  function playBackgroundMusic() {
    if (!audioEl || !audioEl.src) return;
    const targetVol = typeof cfg.music?.volume === "number" ? cfg.music.volume : 0.45;
    audioEl.volume = 0.05;
    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          syncMusicUI(true);
          // Fade-in âm lượng nhẹ nhàng để không bị giật mình trên điện thoại
          let current = 0.05;
          const fadeTimer = setInterval(() => {
            if (audioEl.paused) {
              clearInterval(fadeTimer);
              return;
            }
            current = Math.min(targetVol, current + 0.05);
            audioEl.volume = current;
            if (current >= targetVol) clearInterval(fadeTimer);
          }, 80);
        })
        .catch(() => {
          syncMusicUI(false);
        });
    }
  }

  function toggleMusic() {
    if (!audioEl) return;
    if (isMusicPlaying && !audioEl.paused) {
      audioEl.pause();
      syncMusicUI(false);
    } else {
      playBackgroundMusic();
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener("click", toggleMusic);
  }

  if (audioEl) {
    audioEl.addEventListener("pause", () => syncMusicUI(false));
    audioEl.addEventListener("play", () => syncMusicUI(true));
  }

  // Mở màn hình Gift Gate
  const giftGate = document.getElementById("gift-gate");
  const openGiftBtn = document.getElementById("open-gift-btn");
  const mainContent = document.getElementById("main-content");

  function revealScrollItems() {
    const items = document.querySelectorAll(".reveal-item");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px -10px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  if (openGiftBtn) {
    openGiftBtn.addEventListener("click", () => {
      playBackgroundMusic();
      document.body.classList.remove("gate-locked");
      if (giftGate) giftGate.classList.add("is-opening");
      if (mainContent) {
        mainContent.classList.add("is-visible");
        mainContent.setAttribute("aria-hidden", "false");
      }
      revealScrollItems();
      setTimeout(() => {
        if (giftGate) giftGate.style.display = "none";
      }, 900);
    });
  }

  /* --------------------------------------------------------------------------
     3. BỨC THƯ TƯƠNG TÁC (WAX SEAL & ENVELOPE)
  -------------------------------------------------------------------------- */
  const envelopeWrapper = document.getElementById("envelope-wrapper");
  const waxSealBtn = document.getElementById("wax-seal-btn");
  const closeLetterBtn = document.getElementById("close-letter-btn");
  const letterPaper = document.getElementById("letter-paper");

  function setLetterOpen(open) {
    if (!envelopeWrapper) return;
    envelopeWrapper.classList.toggle("is-open", open);
    if (waxSealBtn) waxSealBtn.setAttribute("aria-expanded", String(open));
    if (letterPaper) letterPaper.setAttribute("aria-hidden", String(!open));
    if (closeLetterBtn) closeLetterBtn.classList.toggle("hidden", !open);
  }

  if (waxSealBtn) {
    waxSealBtn.addEventListener("click", () => setLetterOpen(true));
  }

  if (closeLetterBtn) {
    closeLetterBtn.addEventListener("click", () => {
      setLetterOpen(false);
      if (envelopeWrapper) {
        envelopeWrapper.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. GÓC KỶ NIỆM POLAROID & LIGHTBOX
  -------------------------------------------------------------------------- */
  const polaroidGrid = document.getElementById("polaroid-grid");
  const carouselDotsEl = document.getElementById("carousel-dots");
  const memories = Array.isArray(cfg.memories) ? cfg.memories : [];

  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightbox-backdrop");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxDate = document.getElementById("lightbox-date");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");

  let activeMemoryIndex = 0;

  function renderLightbox(index) {
    if (!memories.length) return;
    activeMemoryIndex = (index + memories.length) % memories.length;
    const item = memories[activeMemoryIndex];
    if (lightboxImg) {
      lightboxImg.src = item.image;
      lightboxImg.alt = item.alt || item.caption || "Ảnh kỷ niệm";
    }
    if (lightboxDate) lightboxDate.textContent = item.date || "";
    if (lightboxCaption) lightboxCaption.textContent = item.caption || "";
    if (lightboxCounter) lightboxCounter.textContent = `${activeMemoryIndex + 1} / ${memories.length}`;
  }

  function openLightbox(index) {
    renderLightbox(index);
    if (lightbox) {
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (lightboxClose) lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  }

  if (polaroidGrid && memories.length) {
    polaroidGrid.innerHTML = "";
    if (carouselDotsEl) carouselDotsEl.innerHTML = "";

    memories.forEach((item, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "polaroid-card";
      card.setAttribute("role", "listitem");
      card.setAttribute("aria-label", `Xem ảnh kỷ niệm ${idx + 1}: ${item.caption}`);

      const photoWrap = document.createElement("div");
      photoWrap.className = "polaroid-photo";

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.alt || item.caption || `Kỷ niệm ${idx + 1}`;
      photoWrap.appendChild(img);

      const dateSpan = document.createElement("span");
      dateSpan.className = "polaroid-date";
      dateSpan.textContent = item.date || "";

      const captionP = document.createElement("p");
      captionP.className = "polaroid-caption";
      captionP.textContent = item.caption || "";

      card.appendChild(photoWrap);
      card.appendChild(dateSpan);
      card.appendChild(captionP);

      card.addEventListener("click", () => openLightbox(idx));
      polaroidGrid.appendChild(card);

      if (carouselDotsEl) {
        const dot = document.createElement("span");
        dot.className = "carousel-dot" + (idx === 0 ? " is-active" : "");
        carouselDotsEl.appendChild(dot);
      }
    });

    // Cập nhật dot chỉ báo khi vuốt ngang trên điện thoại
    polaroidGrid.addEventListener(
      "scroll",
      () => {
        if (!carouselDotsEl) return;
        const cards = polaroidGrid.querySelectorAll(".polaroid-card");
        if (!cards.length) return;
        const center = polaroidGrid.scrollLeft + polaroidGrid.clientWidth / 2;
        let closestIdx = 0;
        let minDist = Infinity;
        cards.forEach((c, idx) => {
          const cardCenter = c.offsetLeft + c.offsetWidth / 2;
          const dist = Math.abs(center - cardCenter);
          if (dist < minDist) {
            minDist = dist;
            closestIdx = idx;
          }
        });
        const dots = carouselDotsEl.querySelectorAll(".carousel-dot");
        dots.forEach((d, idx) => d.classList.toggle("is-active", idx === closestIdx));
      },
      { passive: true }
    );
  }

  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => renderLightbox(activeMemoryIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => renderLightbox(activeMemoryIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") renderLightbox(activeMemoryIndex - 1);
    else if (e.key === "ArrowRight") renderLightbox(activeMemoryIndex + 1);
  });

  // Hỗ trợ vuốt trái/phải trong Lightbox trên điện thoại
  let touchStartX = 0;
  if (lightbox) {
    lightbox.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        renderLightbox(dx > 0 ? activeMemoryIndex - 1 : activeMemoryIndex + 1);
      }
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     5. HỘP QUÀ BÍ MẬT & HIỆU ỨNG CONFETTI
  -------------------------------------------------------------------------- */
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas ? confettiCanvas.getContext("2d") : null;
  let confettiParticles = [];
  let confettiRafId = null;

  function resizeConfettiCanvas() {
    if (!confettiCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = window.innerWidth * dpr;
    confettiCanvas.height = window.innerHeight * dpr;
    if (confettiCtx) {
      confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }
  resizeConfettiCanvas();
  window.addEventListener("resize", resizeConfettiCanvas);

  function spawnConfettiBurst(originX, originY) {
    if (!confettiCtx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const palette = ["#E8C574", "#F7DF9C", "#FAF6F0", "#B93838", "#D96A6A", "#FFEAA7"];
    for (let i = 0; i < 52; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 4.2 + Math.random() * 6.8;
      confettiParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 4 + Math.random() * 5.5,
        color: palette[Math.floor(Math.random() * palette.length)],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        alpha: 1,
        shape: Math.random() > 0.35 ? "rect" : "circle"
      });
    }
    if (!confettiRafId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    if (!confettiCtx) return;
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    confettiParticles = confettiParticles.filter((p) => p.alpha > 0.02 && p.y < window.innerHeight + 30);

    for (let i = 0; i < confettiParticles.length; i++) {
      const p = confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22; // gravity
      p.vx *= 0.985;
      p.rot += p.vRot;
      p.alpha -= 0.013;

      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.alpha);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      if (p.shape === "circle") {
        confettiCtx.beginPath();
        confettiCtx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
        confettiCtx.fill();
      } else {
        confettiCtx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
      }
      confettiCtx.restore();
    }

    if (confettiParticles.length > 0) {
      confettiRafId = requestAnimationFrame(animateConfetti);
    } else {
      confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      confettiRafId = null;
    }
  }

  function createGiftBoxSVG(variantIndex) {
    const boxColors = [
      { body: "#9E2E2E", lid: "#B93838", ribbon: "#E8C574" },
      { body: "#184239", lid: "#205449", ribbon: "#F7DF9C" },
      { body: "#852834", lid: "#A33644", ribbon: "#FAF6F0" },
      { body: "#263B4D", lid: "#334F66", ribbon: "#E8C574" }
    ];
    const theme = boxColors[variantIndex % boxColors.length];
    return `
      <svg viewBox="0 0 96 92" width="88" height="84" aria-hidden="true">
        <rect x="16" y="34" width="64" height="48" rx="7" fill="${theme.body}" stroke="rgba(232,197,116,0.4)" stroke-width="1.5"/>
        <rect x="11" y="22" width="74" height="16" rx="5" fill="${theme.lid}" stroke="rgba(232,197,116,0.5)" stroke-width="1.5"/>
        <rect x="42" y="22" width="12" height="60" fill="${theme.ribbon}"/>
        <rect x="16" y="52" width="64" height="10" fill="${theme.ribbon}" opacity="0.92"/>
        <path d="M48 22 C35 7 22 10 26 20 C29 25 41 24 48 22 Z" fill="${theme.ribbon}"/>
        <path d="M48 22 C61 7 74 10 70 20 C67 25 55 24 48 22 Z" fill="${theme.ribbon}"/>
        <circle cx="48" cy="22" r="4.5" fill="#FFF4D2"/>
      </svg>
    `;
  }

  const vouchersGrid = document.getElementById("vouchers-grid");
  const vouchers = Array.isArray(cfg.vouchers) ? cfg.vouchers : [];

  if (vouchersGrid && vouchers.length) {
    vouchersGrid.innerHTML = "";
    vouchers.forEach((v, idx) => {
      const card = document.createElement("div");
      card.className = "voucher-card glass-panel";
      card.dataset.voucherId = v.id || `voucher-${idx}`;

      // Nút bấm hộp quà chưa mở
      const triggerBtn = document.createElement("button");
      triggerBtn.type = "button";
      triggerBtn.className = "voucher-box-trigger";
      triggerBtn.setAttribute("aria-label", `Mở ${v.boxLabel || "Hộp quà bí mật"}`);
      triggerBtn.innerHTML = `
        <div class="gift-box-icon">${createGiftBoxSVG(idx)}</div>
        <h3 class="gift-box-label">${v.boxLabel || `Hộp quà #${idx + 1}`}</h3>
        <span class="gift-box-cta">Chạm để mở quà ✨</span>
      `;

      // Thẻ Voucher hiện ra sau khi mở
      const ticket = document.createElement("div");
      ticket.className = "voucher-ticket";
      ticket.innerHTML = `
        <div>
          <div class="voucher-ticket-top">
            <span class="voucher-tag">${v.tag || "Quà Giáng Sinh"}</span>
            <span class="voucher-emoji" aria-hidden="true">${v.icon || "🎁"}</span>
          </div>
          <h3 class="voucher-title">${v.title || "Voucher Tình Yêu"}</h3>
          <p class="voucher-desc">${v.description || ""}</p>
        </div>
        <div class="voucher-footer-row">
          <span>Dành riêng cho ${recipient}</span>
          <span class="voucher-redeemed-badge">✓ Đã mở khóa</span>
        </div>
      `;

      triggerBtn.addEventListener("click", () => {
        if (card.classList.contains("is-shaking") || card.classList.contains("is-opened")) return;
        card.classList.add("is-shaking");

        const rect = card.getBoundingClientRect();
        const burstX = rect.left + rect.width / 2;
        const burstY = rect.top + rect.height * 0.42;

        setTimeout(() => {
          card.classList.remove("is-shaking");
          card.classList.add("is-opened");
          spawnConfettiBurst(burstX, burstY);
        }, 420);
      });

      card.appendChild(triggerBtn);
      card.appendChild(ticket);
      vouchersGrid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     6. TUYẾT RƠI & BOKEH NHẸ NHÀNG TRÊN HTML5 CANVAS (TỐI ƯU PIN & FPS)
  -------------------------------------------------------------------------- */
  const snowCanvas = document.getElementById("snow-canvas");
  const snowCtx = snowCanvas ? snowCanvas.getContext("2d") : null;

  if (snowCanvas && snowCtx) {
    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes = [];
    let bokehs = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function initSnowScene() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      snowCanvas.width = width * dpr;
      snowCanvas.height = height * dpr;
      snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const flakeCount = width < 640 ? 36 : 64;
      const bokehCount = width < 640 ? 8 : 14;

      flakes = Array.from({ length: flakeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.1 + Math.random() * 2.4,
        vy: 0.42 + Math.random() * 0.85,
        vx: (Math.random() - 0.5) * 0.32,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.55
      }));

      bokehs = Array.from({ length: bokehCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 16 + Math.random() * 34,
        vy: -0.12 - Math.random() * 0.18,
        vx: (Math.random() - 0.5) * 0.14,
        alpha: 0.03 + Math.random() * 0.055,
        warm: Math.random() > 0.25
      }));
    }

    initSnowScene();
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initSnowScene, 180);
    });

    function drawFrame() {
      if (document.hidden) {
        requestAnimationFrame(drawFrame);
        return;
      }

      snowCtx.clearRect(0, 0, width, height);

      // Bokeh ấm nhẹ
      for (let i = 0; i < bokehs.length; i++) {
        const b = bokehs[i];
        if (!reducedMotion) {
          b.x += b.vx;
          b.y += b.vy;
          if (b.y < -b.r) b.y = height + b.r;
          if (b.x < -b.r) b.x = width + b.r;
          if (b.x > width + b.r) b.x = -b.r;
        }
        snowCtx.beginPath();
        snowCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        snowCtx.fillStyle = b.warm
          ? `rgba(232, 197, 116, ${b.alpha})`
          : `rgba(250, 246, 240, ${b.alpha * 0.7})`;
        snowCtx.fill();
      }

      // Bông tuyết dịu mắt
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!reducedMotion) {
          f.phase += 0.015;
          f.x += f.vx + Math.sin(f.phase) * 0.28;
          f.y += f.vy;

          if (f.y > height + 6) {
            f.y = -6;
            f.x = Math.random() * width;
          }
          if (f.x > width + 6) f.x = -6;
          if (f.x < -6) f.x = width + 6;
        }

        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        snowCtx.fillStyle = `rgba(250, 246, 240, ${f.alpha})`;
        snowCtx.fill();
      }

      if (!reducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();
  }
})();
