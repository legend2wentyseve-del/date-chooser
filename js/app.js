(function () {
  const STORAGE_KEY = "date-planner-choices";

  const params = new URLSearchParams(window.location.search);
  const resetRequested = params.has("reset");
  if (resetRequested) {
    localStorage.removeItem(STORAGE_KEY);
    params.delete("reset");
    const query = params.toString();
    window.history.replaceState({}, "", query ? `?${query}` : window.location.pathname);
  }

  const els = {
    planTitle: document.getElementById("plan-title"),
    planSubtitle: document.getElementById("plan-subtitle"),
    stepWelcome: document.getElementById("step-welcome"),
    stepPick: document.getElementById("step-pick"),
    stepSummary: document.getElementById("step-summary"),
    progressFill: document.getElementById("progress-fill"),
    stepLabel: document.getElementById("step-label"),
    stepPrompt: document.getElementById("step-prompt"),
    locationGrid: document.getElementById("location-grid"),
    summaryList: document.getElementById("summary-list"),
    submittedBanner: document.getElementById("submitted-banner"),
    btnStart: document.getElementById("btn-start"),
    btnBack: document.getElementById("btn-back"),
    btnNext: document.getElementById("btn-next"),
    btnEdit: document.getElementById("btn-edit"),
    btnSubmit: document.getElementById("btn-submit"),
  };

  let currentStep = 0; // 0 = welcome, 1..N = timepoints, N+1 = summary
  const choices = resetRequested ? {} : loadChoices();

  const totalPickSteps = DATE_PLAN.timepoints.length;

  init();

  function init() {
    els.planTitle.textContent = DATE_PLAN.title;
    els.planSubtitle.textContent = DATE_PLAN.subtitle;

    els.btnStart.addEventListener("click", () => goToStep(1));
    els.btnBack.addEventListener("click", onBack);
    els.btnNext.addEventListener("click", onNext);
    els.btnEdit.addEventListener("click", () => goToStep(1));
    els.btnSubmit.addEventListener("click", onSubmit);

    if (!resetRequested && Object.keys(choices).length === totalPickSteps) {
      goToStep(totalPickSteps + 1);
    } else {
      goToStep(0);
    }
  }

  function loadChoices() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveChoices() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(choices));
  }

  function goToStep(step) {
    currentStep = step;

    els.stepWelcome.classList.toggle("step--active", step === 0);
    els.stepWelcome.hidden = step !== 0;

    const isPick = step >= 1 && step <= totalPickSteps;
    els.stepPick.classList.toggle("step--active", isPick);
    els.stepPick.hidden = !isPick;

    const isSummary = step === totalPickSteps + 1;
    els.stepSummary.classList.toggle("step--active", isSummary);
    els.stepSummary.hidden = !isSummary;

    if (isPick) renderPickStep(step - 1);
    if (isSummary) renderSummary();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderPickStep(timepointIndex) {
    const tp = DATE_PLAN.timepoints[timepointIndex];
    const progress = ((timepointIndex + 1) / totalPickSteps) * 100;

    els.progressFill.style.width = `${progress}%`;
    els.progressFill.parentElement.setAttribute("aria-valuenow", String(Math.round(progress)));
    els.stepLabel.textContent = tp.label;
    els.stepPrompt.textContent = tp.prompt;

    const selectedId = choices[tp.id]?.locationId ?? null;
    els.btnNext.disabled = !selectedId;

    els.locationGrid.innerHTML = "";

    tp.locations.forEach((loc) => {
      const card = document.createElement("article");
      card.className = "location-card" + (selectedId === loc.id ? " location-card--selected" : "");
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", selectedId === loc.id ? "true" : "false");
      card.tabIndex = 0;
      card.dataset.locationId = loc.id;

      const preview = `<img class="location-card__image" src="${escapeAttr(getPlaceholderImageUrl(loc.name))}" alt="${escapeAttr(loc.name)}" loading="lazy" />`;

      card.innerHTML = `
        <span class="location-card__check" aria-hidden="true">${selectedId === loc.id ? "✓" : ""}</span>
        ${preview}
        <div class="location-card__body">
          <h3 class="location-card__name">${escapeHtml(loc.name)}</h3>
          <p class="location-card__desc">${escapeHtml(loc.description)}</p>
          <a class="location-card__link" href="${escapeAttr(loc.mapsUrl)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">
            구글 지도에서 보기 ↗
          </a>
        </div>
      `;

      card.addEventListener("click", () => selectLocation(tp, loc));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectLocation(tp, loc);
        }
      });

      els.locationGrid.appendChild(card);
    });
  }

  function selectLocation(timepoint, location) {
    choices[timepoint.id] = {
      timepointLabel: timepoint.label,
      locationId: location.id,
      name: location.name,
      mapsUrl: location.mapsUrl,
      imageUrl: location.imageUrl,
      embedUrl: location.embedUrl,
    };
    saveChoices();
    renderPickStep(currentStep - 1);
  }

  function renderSummary() {
    els.summaryList.innerHTML = "";
    els.submittedBanner.hidden = true;
    els.btnSubmit.disabled = false;

    DATE_PLAN.timepoints.forEach((tp) => {
      const pick = choices[tp.id];
      if (!pick) return;

      const item = document.createElement("div");
      item.className = "summary-item";

      const thumb = `<img class="summary-item__thumb" src="${escapeAttr(getPlaceholderImageUrl(pick.name))}" alt="" />`;

      item.innerHTML = `
        ${thumb}
        <div>
          <p class="summary-item__time">${escapeHtml(pick.timepointLabel)}</p>
          <p class="summary-item__name">${escapeHtml(pick.name)}</p>
          <a class="summary-item__link" href="${escapeAttr(pick.mapsUrl)}" target="_blank" rel="noopener noreferrer">구글 지도 열기 ↗</a>
        </div>
      `;

      els.summaryList.appendChild(item);
    });
  }

  function onBack() {
    if (currentStep <= 1) goToStep(0);
    else goToStep(currentStep - 1);
  }

  function onNext() {
    if (currentStep < totalPickSteps) goToStep(currentStep + 1);
    else goToStep(totalPickSteps + 1);
  }

  async function onSubmit() {
    els.btnSubmit.disabled = true;
    els.btnSubmit.textContent = "보내는 중…";

    try {
      await sendChoicesEmail(choices);
      saveChoices();
      els.submittedBanner.hidden = false;
      els.submittedBanner.innerHTML =
        "<p>곧 만나 💜</p>";
      launchConfetti();
    } catch (err) {
      console.error("이메일 전송 실패:", err);
      els.btnSubmit.disabled = false;
      els.btnSubmit.innerHTML =
        '이 코스로 보낼래 <span class="btn-arrow" aria-hidden="true">♥</span>';
      els.submittedBanner.hidden = false;
      els.submittedBanner.innerHTML =
        "<p>이메일 전송에 실패했어요. 다시 시도해 주세요.</p>";
      els.submittedBanner.classList.add("submitted-banner--error");
    }
  }

  async function sendChoicesEmail(choicesData) {
    const lines = DATE_PLAN.timepoints
      .map((tp) => {
        const pick = choicesData[tp.id];
        if (!pick) return null;
        return `${pick.timepointLabel}: ${pick.name}\n  ${pick.mapsUrl}`;
      })
      .filter(Boolean);

    const body = {
      _subject: "데이트 장소 선택 💜",
      _template: "box",
      message: lines.join("\n\n"),
      "Date choices": lines.join(" | "),
    };

    DATE_PLAN.timepoints.forEach((tp) => {
      const pick = choicesData[tp.id];
      if (pick) {
        body[tp.label] = `${pick.name} — ${pick.mapsUrl}`;
      }
    });

    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(EMAIL_CONFIG.to)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.success !== "true" && data.success !== true) {
      throw new Error("FormSubmit 요청이 거절되었습니다.");
    }
  }

  function launchConfetti() {
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colors = ["#6844bf", "#7a59d3", "#9176e2", "#ab97ec", "#ddd5fb", "#ffd4f3"];
    const gravity = 0.22;
    const drag = 0.99;
    const particles = [];
    const count = 320;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight * 0.28;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 8;
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.3,
        size: 7 + Math.random() * 9,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.45,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 105 + Math.random() * 70,
        shape: Math.random() < 0.22 ? "heart" : Math.random() < 0.4 ? "petal" : "square",
      });
    }

    let frame = 0;
    const maxFrames = 220;

    function draw() {
      frame++;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const p of particles) {
        if (p.life <= 0) continue;
        p.life -= 1;
        p.vx *= drag;
        p.vy = p.vy * drag + gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.rotSpeed;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / 120);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === "heart") {
          drawHeart(ctx, p.size);
        } else if (p.shape === "petal") {
          drawPetal(ctx, p.size);
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        }
        ctx.restore();
      }

      if (frame < maxFrames) {
        requestAnimationFrame(draw);
      } else {
        canvas.remove();
      }
    }

    requestAnimationFrame(draw);
    window.addEventListener("resize", resize, { once: true });
  }

  function drawHeart(ctx, size) {
    const s = size * 0.08;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.34);
    ctx.bezierCurveTo(-6 * s, -2 * s, -11 * s, 5 * s, 0, 11 * s);
    ctx.bezierCurveTo(11 * s, 5 * s, 6 * s, -2 * s, 0, size * 0.34);
    ctx.closePath();
    ctx.fill();
  }

  function drawPetal(ctx, size) {
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.52, size * 0.28, Math.PI / 5, 0, Math.PI * 2);
    ctx.fill();
  }

  function getPlaceholderImageUrl(name) {
    const koreanLabel = getKoreanPronunciation(name);
    const safeLabel = escapeHtml(koreanLabel);
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ddd5fb" />
            <stop offset="100%" stop-color="#c4b7f5" />
          </linearGradient>
        </defs>
        <rect width="400" height="280" fill="url(#bg)" />
        <text x="200" y="148"
          text-anchor="middle"
          dominant-baseline="middle"
          font-family="'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
          font-size="28"
          font-weight="700"
          fill="#2d1f5d">${safeLabel}</text>
      </svg>
    `.trim();
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function getKoreanPronunciation(name) {
    const labels = {
      "Arcadia Adventures (Escape Room)": "아카디아 어드벤처스",
      "Ke Charcoal Grill & Sushi": "케이 차콜 그릴 앤 스시",
      "Olea Restaurant": "올레아 레스토랑",
      SUMAQ: "수마크",
      "Chez Nguyễn - Authentic Vietnamese Kitchen & Bar": "셰 응우옌",
      Porch: "포치",
      "Orchard Restaurant": "오차드 레스토랑",
      "Ten Foot Henry": "텐 풋 헨리",
      "Made by Marcus": "메이드 바이 마커스",
      "Village Ice Cream ": "빌리지 아이스크림",
      "Phillistine's": "필리스틴스",
      "Le Comptoir by François": "르 콩투아 바이 프랑수아",
      "Chocoberry London (Kensington)": "초코베리 런던",
      "Noto Gelato": "노토 젤라또",
      "Go to Calgary Night Viewpoint": "캘거리 야경 포인트",
      "Late Night Movie": "심야 영화",
      "Walk Near Prince's Island Park": "프린스 아일랜드 산책",
      "Board Game Cafe": "보드게임 카페",
      "Karaoke (노래방)": "노래방",
    };
    return labels[name] || name;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function escapeAttr(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
})();
