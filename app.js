(function () {
  const DATA = window.APP_DATA;
  const TABS = [
    { id: "prep", title: "Подготовка" },
    { id: "calendar", title: "Календарь смен" },
    { id: "roster", title: "Табель БР" },
    { id: "calc", title: "Калькулятор ГДЗС" },
    { id: "ttx", title: "ТТХ Автомобилей" },
    { id: "nozzles", title: "ТТХ Стволов" },
    { id: "hoses", title: "ТТХ рукавов" },
    { id: "gdzs", title: "ГДЗС" },
    { id: "book", title: "Книга Нач.Отряда" }
  ];

  const STORAGE_KEY = "prep_checked_items_v2_android";
  const DAILY_SCHEDULE = [
    { id: 0, startMin: 480, endMin: 510, time: "08:00 – 08:30", title: "Развод и смена караулов", details: "Построение, проверка внешнего вида и наличия л/с, приём-сдача пожарных автомобилей, ПТВ, АСО, СИЗОД и служебных помещений, доклады КО и НК." },
    { id: 1, startMin: 510, endMin: 540, time: "08:30 – 09:00", title: "Проверка № 1 СИЗОД и постановка в расчёт", details: "Проведение проверки № 1 дыхательных аппаратов (ПТС Профи-М / Омега), укладка БОП, подготовка учебных мест." },
    { id: 2, startMin: 540, endMin: 750, time: "09:00 – 12:30", title: "Учебные занятия (4 учебных часа)", details: "Теоретические и практические занятия по профессиональной, тактической, технической подготовке, ГДЗС и охране труда (с перерывами между часами)." },
    { id: 3, startMin: 750, endMin: 780, time: "12:30 – 13:00", title: "Обслуживание ПТВ, подготовка к обеду", details: "Приведение в порядок учебного имущества и ПТВ после занятий, личная гигиена." },
    { id: 4, startMin: 780, endMin: 840, time: "13:00 – 14:00", title: "Обед", details: "Приём пищи личным составом дежурного караула (с соблюдением постоянной готовности к выезду по тревоге)." },
    { id: 5, startMin: 840, endMin: 900, time: "14:00 – 15:00", title: "Самоподготовка и изучение района выезда", details: "Изучение оперативно-тактических особенностей района выезда 4 ПСЧ, объектов с ночным пребыванием, ППВ и нормативов." },
    { id: 6, startMin: 900, endMin: 1020, time: "15:00 – 17:00", title: "Хозяйственные работы и обслуживание ПТВ", details: "Уход за техникой, рукавным хозяйством, проверка источников ППВ, наведение порядка на территории и в помещениях части." },
    { id: 7, startMin: 1020, endMin: 1080, time: "17:00 – 18:00", title: "Физическая подготовка", details: "Спортивно-массовая работа, тренировка выносливости и силовых нормативов, поддержание физической формы." },
    { id: 8, startMin: 1080, endMin: 1140, time: "18:00 – 19:00", title: "Ужин", details: "Приём пищи личным составом караула." },
    { id: 9, startMin: 1140, endMin: 1200, time: "19:00 – 20:00", title: "Обслуживание техники и уборка гаража", details: "Проверка укомплектованности ПА, чистка и сушка БОП, наведение порядка в гараже и постах." },
    { id: 10, startMin: 1200, endMin: 1320, time: "20:00 – 22:00", title: "Информирование, самоподготовка, личное время", details: "Доведение оперативной обстановки, самостоятельная подготовка к зачётам/экзаменам, личное время." },
    { id: 11, startMin: 1320, endMin: 1380, time: "22:00 – 23:00", title: "Подготовка ко сну и проверка постов", details: "Инструктаж и смена дневальных, проверка несения службы на постах, личная гигиена." },
    { id: 12, startMin: 1380, endMin: 360, time: "23:00 – 06:00", title: "Ночной отдых (отбой)", details: "Отдых дежурного караула в спальном помещении (в готовности к немедленному сбору по тревоге); несение службы дневальными по графику." },
    { id: 13, startMin: 360, endMin: 390, time: "06:00 – 06:30", title: "Подъём, зарядка и уборка", details: "Подъём личного состава, утренняя физическая зарядка, заправка постелей, уборка спального и караульного помещений." },
    { id: 14, startMin: 390, endMin: 420, time: "06:30 – 07:00", title: "Завтрак", details: "Приём пищи личным составом дежурного караула." },
    { id: 15, startMin: 420, endMin: 465, time: "07:00 – 07:45", title: "Подготовка к сдаче дежурства", details: "Приведение в порядок пожарных автомобилей, ПТВ, СИЗОД, документации и закреплённых помещений перед сменой караулов." },
    { id: 16, startMin: 465, endMin: 480, time: "07:45 – 08:00", title: "Построение на развод", details: "Построение сменяющегося и заступающего караулов, доклад готовности к смене дежурства." }
  ];

  function loadInt(k, def) {
    try {
      const v = localStorage.getItem(k);
      return v !== null ? Number(v) : def;
    } catch (e) { return def; }
  }
  function saveVal(k, v) {
    try { localStorage.setItem(k, String(v)); } catch (e) {}
  }

  const nowInit = new Date();
  let state = {
    tab: "prep",
    calYear: nowInit.getFullYear(),
    calMonth: nowInit.getMonth(),
    calSelected: new Date(nowInit.getFullYear(), nowInit.getMonth(), nowInit.getDate()),
    myGuard: loadInt("shift_my_guard_v3", 2),
    cycleOffset: loadInt("shift_cycle_offset_v3", 0),
    showCalib: false,
    expandedSlotId: null,
    customDates: new Set((localStorage.getItem("shift_custom_dates_v3") || "").split("|").filter(Boolean)),
    notifyBeforeShift: localStorage.getItem("shift_notify_24h_v3") === "1",
    notifyStatus: "",
    expandedPrep: new Set([1]),
    quizMode: false,
    revealedTokens: new Set(),
    checked: loadChecked(),
    truckCat: "Все",
    nozzleCat: "Все",
    hoseCat: "Все",
    bookCat: "Все",
    bookQuery: "",
    calc: {
      pMin: 280,
      pOchg: 230,
      volume: 6.8,
      consumption: 40,
      reserve: 55,
      complex: false
    }
  };

  function loadChecked() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || "";
      return new Set(raw ? raw.split("|") : []);
    } catch (e) {
      return new Set();
    }
  }
  function saveChecked() {
    try {
      localStorage.setItem(STORAGE_KEY, Array.from(state.checked).sort().join("|"));
    } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  window.openLightbox = function (src) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightboxImg").src = src;
    lb.classList.add("open");
  };
  window.closeLightbox = function () {
    document.getElementById("lightbox").classList.remove("open");
  };

  function renderTabs() {
    const bar = document.getElementById("tabsBar");
    bar.innerHTML = TABS.map(t =>
      `<button class="tab-btn ${state.tab === t.id ? "active" : ""}" data-tab="${t.id}">${esc(t.title)}</button>`
    ).join("");
    bar.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.tab = btn.dataset.tab;
        renderTabs();
        renderMain();
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });
  }

  function renderImages(imageNames) {
    const srcs = (imageNames || []).map(n => DATA.imageMap[n]).filter(Boolean);
    if (!srcs.length) return "";
    const multi = srcs.length > 1 ? "multi" : "";
    return `<div class="carousel ${multi}">${srcs.map(s =>
      `<img src="${esc(s)}" loading="lazy" onclick="openLightbox('${esc(s)}')" alt="" />`
    ).join("")}</div>`;
  }

  function formatQuizPoint(raw) {
    return esc(String(raw || "").replace(/\{\{/g, "").replace(/\}\}/g, ""));
  }

  function renderPrep() {
    let total = 0, done = 0;
    DATA.prepCards.forEach(c => {
      c.items.forEach((_, idx) => {
        total++;
        if (state.checked.has(`c${c.number}_i${idx}`)) done++;
      });
    });
    const pct = total ? Math.round((done / total) * 100) : 0;

    let html = `
      <div class="card">
        <div class="controls-row">
          <div class="card-title">Прогресс подготовки</div>
          <div class="spacer"></div>
          <button class="btn" id="btnExpandAll">Развернуть</button>
          <button class="btn" id="btnCollapseAll">Свернуть</button>
        </div>
        <div class="progress-wrap">
          <div class="progress-meta">
            <span>Прогресс подготовки</span>
            <span><b>${done} / ${total} (${pct}%)</b></span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        
      </div>
    `;

    DATA.prepCards.forEach(card => {
      const isOpen = state.expandedPrep.has(card.number);
      html += `
        <div class="card">
          <div class="acc-header" data-acc="${card.number}">
            <div class="num-badge">${card.number}</div>
            <div>
              <div class="acc-title">${esc(card.title)}</div>
              <div class="acc-sub">${esc(card.subtitle)}</div>
            </div>
            <div class="chevron">${isOpen ? "▲" : "▼"}</div>
          </div>
          ${isOpen ? `<div class="acc-body">${card.items.map((item, idx) => {
            const key = `c${card.number}_i${idx}`;
            const isDone = state.checked.has(key);
            return `
              <div class="prep-item ${isDone ? "done" : ""}">
                <button class="check-btn ${isDone ? "done" : ""}" data-check="${key}">${isDone ? "✓" : ""}</button>
                <div style="flex:1;min-width:0;">
                  <div class="prep-item-heading">${esc(item.heading)}</div>
                  ${item.points.map((pt, pIdx) => `
                    <div class="point-row">
                      <span class="point-dot">•</span>
                      <span class="point-text">${formatQuizPoint(pt, `${key}_p${pIdx}`)}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            `;
          }).join("")}</div>` : ""}
        </div>
      `;
    });

    const el = document.getElementById("mainContent");
    el.innerHTML = html;


    document.getElementById("btnExpandAll").onclick = () => {
      state.expandedPrep = new Set(DATA.prepCards.map(c => c.number));
      renderPrep();
    };
    document.getElementById("btnCollapseAll").onclick = () => {
      state.expandedPrep.clear();
      renderPrep();
    };
    el.querySelectorAll("[data-acc]").forEach(h => {
      h.onclick = () => {
        const n = Number(h.dataset.acc);
        if (state.expandedPrep.has(n)) state.expandedPrep.delete(n);
        else state.expandedPrep.add(n);
        renderPrep();
      };
    });
    el.querySelectorAll("[data-check]").forEach(b => {
      b.onclick = () => {
        const k = b.dataset.check;
        if (state.checked.has(k)) state.checked.delete(k);
        else state.checked.add(k);
        saveChecked();
        renderPrep();
      };
    });
    el.querySelectorAll("[data-token]").forEach(sp => {
      sp.onclick = () => {
        const t = sp.dataset.token;
        if (state.revealedTokens.has(t)) state.revealedTokens.delete(t);
        else state.revealedTokens.add(t);
        renderPrep();
      };
    });
  }

  function renderRoster() {
    const el = document.getElementById("mainContent");
    el.innerHTML = DATA.roles.map(r => `
      <div class="card">
        <div class="card-top">
          <div>
            <div class="card-title">${esc(r.roleTitle)}</div>
            <div class="card-cat">${esc(r.dutySummary)}</div>
          </div>
          <span class="badge">${esc(r.code)}</span>
        </div>
        ${r.actions.map(a => `
          <div class="point-row">
            <span class="point-dot">•</span>
            <span>${esc(a)}</span>
          </div>
        `).join("")}
      </div>
    `).join("");
  }

  function fmtNum(v) {
    if (Math.abs(v - Math.round(v)) < 1e-6) return String(Math.round(v));
    return v.toFixed(1).replace(".", ",");
  }

  function renderCalc() {
    const c = state.calc;
    const pMin = Number(c.pMin) || 0;
    const pOchg = Number(c.pOchg) || 0;
    const div = c.complex ? 3 : 2;
    const pMaxDrop = Math.max(0, pMin - c.reserve) / div;
    const pExitPlanned = Math.max(c.reserve, pMin - pMaxDrop);
    const pActualDrop = Math.max(0, pMin - pOchg);
    const pControlExit = c.complex ? (pActualDrop * 2 + c.reserve) : (pActualDrop + c.reserve);
    const totalMin = (c.consumption > 0 && pMin > c.reserve) ? Math.floor(((pMin - c.reserve) * c.volume) / c.consumption) : 0;
    const workMin = (c.consumption > 0 && pOchg > pControlExit) ? Math.floor(((pOchg - pControlExit) * c.volume) / c.consumption) : 0;

    const el = document.getElementById("mainContent");
    el.innerHTML = `
      <div class="card">
        <div class="card-title" style="margin-bottom:10px;">Исходные данные звена (ДАСВ)</div>
        <div class="calc-grid">
          <div>
            <div class="input-label">P min при включ. (бар)</div>
            <input class="num-input" id="inPMin" type="number" inputmode="numeric" value="${esc(c.pMin)}" />
          </div>
          <div>
            <div class="input-label">P у очага (бар)</div>
            <input class="num-input" id="inPOchg" type="number" inputmode="numeric" value="${esc(c.pOchg)}" />
          </div>
        </div>
        <div class="toggle-row">
          <span>Сложная планировка (делитель 3)</span>
          <input type="checkbox" id="chkComplex" ${c.complex ? "checked" : ""} style="width:20px;height:20px;accent-color:var(--accent);" />
        </div>
        <div class="calc-grid" style="margin-bottom:0;">
          <div>
            <div class="input-label">Баллон (л)</div>
            <div class="seg-group">
              ${[6.8, 7.0, 9.0].map(v => `<button class="seg-btn ${c.volume === v ? "active" : ""}" data-vol="${v}">${v} л</button>`).join("")}
            </div>
          </div>
          <div>
            <div class="input-label">Расход (л/мин)</div>
            <div class="seg-group">
              ${[40, 45].map(v => `<button class="seg-btn ${c.consumption === v ? "active" : ""}" data-cons="${v}">${v}</button>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title" style="margin-bottom:8px;">Результаты расчёта</div>
        <div class="res-row"><span>Общее время работы в СИЗОД</span><span class="res-val hi">${totalMin} мин</span></div>
        <div class="res-row"><span>Макс. допустимое падение до очага</span><span class="res-val">${Math.round(pMaxDrop)} бар</span></div>
        <div class="res-row" style="border-bottom:1px solid var(--border);padding-bottom:10px;margin-bottom:4px;"><span>Давление возвращения (по плану)</span><span class="res-val">${Math.round(pExitPlanned)} бар</span></div>
        <div class="res-row"><span>Факт. падение до очага (P пад)</span><span class="res-val">${Math.round(pActualDrop)} бар</span></div>
        <div class="res-row"><span>Контрольное давление выхода (P к.вых)</span><span class="res-val hi">${Math.round(pControlExit)} бар</span></div>
        <div class="res-row"><span>Время работы у очага (T раб)</span><span class="res-val hi">${workMin} мин</span></div>
      </div>

      <div class="card">
        <div class="card-title" style="margin-bottom:4px;">ƒ Ход решения (Приказ № 640)</div>
        <div class="card-cat" style="margin-bottom:8px;">Параметры: V бал = ${fmtNum(c.volume)} л, Q возд = ${fmtNum(c.consumption)} л/мин, P рез = ${fmtNum(c.reserve)} бар, планировка: ${c.complex ? "сложная (×2, ÷3)" : "простая (÷2)"}.</div>

        <div class="step-box">
          <div class="step-title">1. Общее время работы в СИЗОД (T общ)</div>
          <div class="step-formula">T общ = (P min − P рез) × V бал / Q возд</div>
          <div class="step-calc">(${fmtNum(pMin)} − ${fmtNum(c.reserve)}) × ${fmtNum(c.volume)} / ${fmtNum(c.consumption)} = ${totalMin} мин</div>
        </div>
        <div class="step-box">
          <div class="step-title">2. Макс. допустимое падение до очага (P max.пад)</div>
          <div class="step-formula">P max.пад = (P min − P рез) / ${div}</div>
          <div class="step-calc">(${fmtNum(pMin)} − ${fmtNum(c.reserve)}) / ${div} = ${Math.round(pMaxDrop)} бар</div>
        </div>
        <div class="step-box">
          <div class="step-title">3. Плановое давление возвращения (P вых.план)</div>
          <div class="step-formula">P вых.план = P min − P max.пад</div>
          <div class="step-calc">${fmtNum(pMin)} − ${Math.round(pMaxDrop)} = ${Math.round(pExitPlanned)} бар</div>
        </div>
        <div class="step-box">
          <div class="step-title">4. Фактическое падение до очага (P пад)</div>
          <div class="step-formula">P пад = P min − P очаг</div>
          <div class="step-calc">${fmtNum(pMin)} − ${fmtNum(pOchg)} = ${Math.round(pActualDrop)} бар</div>
        </div>
        <div class="step-box">
          <div class="step-title">5. Контрольное давление выхода (P к.вых)</div>
          <div class="step-formula">${c.complex ? "P к.вых = P пад × 2 + P рез" : "P к.вых = P пад + P рез"}</div>
          <div class="step-calc">${c.complex ? `${Math.round(pActualDrop)} × 2 + ${fmtNum(c.reserve)}` : `${Math.round(pActualDrop)} + ${fmtNum(c.reserve)}`} = ${Math.round(pControlExit)} бар</div>
        </div>
        <div class="step-box">
          <div class="step-title">6. Ожидаемое время работы у очага (T раб)</div>
          <div class="step-formula">T раб = (P очаг − P к.вых) × V бал / Q возд</div>
          <div class="step-calc">(${fmtNum(pOchg)} − ${Math.round(pControlExit)}) × ${fmtNum(c.volume)} / ${fmtNum(c.consumption)} = ${workMin} мин</div>
        </div>
      </div>
    `;

    const inMin = document.getElementById("inPMin");
    const inOchg = document.getElementById("inPOchg");
    inMin.onchange = () => { state.calc.pMin = Number(inMin.value) || 0; renderCalc(); };
    inOchg.onchange = () => { state.calc.pOchg = Number(inOchg.value) || 0; renderCalc(); };
    document.getElementById("chkComplex").onchange = (e) => { state.calc.complex = e.target.checked; renderCalc(); };
    el.querySelectorAll("[data-vol]").forEach(b => b.onclick = () => { state.calc.volume = Number(b.dataset.vol); renderCalc(); });
    el.querySelectorAll("[data-cons]").forEach(b => b.onclick = () => { state.calc.consumption = Number(b.dataset.cons); renderCalc(); });
  }

  function renderTrucks() {
    const cats = ["Все", "АЦ", "АКП", "Остальная техника"];
    const list = state.truckCat === "Все" ? DATA.trucks : DATA.trucks.filter(t => t.category === state.truckCat);
    const statusClass = s => s === "inService" ? "green" : (s === "businessTrip" ? "blue" : (s === "repair" ? "red" : ""));

    const el = document.getElementById("mainContent");
    el.innerHTML = `
      <div class="filter-bar">${cats.map(c => `<button class="filter-pill ${state.truckCat === c ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      ${list.map(t => `
        <div class="card">
          <div class="card-top">
            <div>
              <div class="card-title">${esc(t.title)}</div>
              <div class="card-cat">Гос. номера: ${esc(t.regNumbers)}</div>
            </div>
            <span class="badge ${statusClass(t.status)}">${esc(t.statusText)}</span>
          </div>
          ${t.repairNote ? `<div class="repair-note">${esc(t.repairNote)}</div>` : ""}
          ${renderImages(t.images)}
          <div>${t.specs.map(s => `<div class="spec-row"><span class="spec-label">${esc(s.label)}</span><span class="spec-val">${esc(s.value)}</span></div>`).join("")}</div>
        </div>
      `).join("")}
    `;
    el.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => { state.truckCat = b.dataset.cat; renderTrucks(); });
  }

  function renderEquipList(items, cats, stateKey, rerender) {
    const activeCat = state[stateKey];
    const list = activeCat === "Все" ? items : items.filter(x => x.category === activeCat);
    const el = document.getElementById("mainContent");
    el.innerHTML = `
      <div class="filter-bar">${cats.map(c => `<button class="filter-pill ${activeCat === c ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      ${list.map(item => `
        <div class="card">
          <div class="card-top">
            <div>
              <div class="card-title">${esc(item.title)}</div>
              <div class="card-cat">${esc(item.category)}</div>
            </div>
            <span class="badge">${esc(item.badge)}</span>
          </div>
          ${renderImages(item.images)}
          <div class="section-label">Назначение</div>
          ${item.purpose.map(p => `<div class="point-row"><span class="point-dot">•</span><span>${esc(p)}</span></div>`).join("")}
          <div class="section-label">ТТХ</div>
          ${item.specs.map(s => `<div class="point-row"><span class="point-dot">•</span><span>${esc(s)}</span></div>`).join("")}
          <div class="testing-box">
            <div class="section-label">Осмотр и испытания</div>
            ${item.testing.map(t => `<div class="point-row"><span class="point-dot" style="color:var(--green);">•</span><span>${esc(t)}</span></div>`).join("")}
          </div>
        </div>
      `).join("")}
    `;
    el.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => { state[stateKey] = b.dataset.cat; rerender(); });
  }

  function renderGDZS() {
    const el = document.getElementById("mainContent");
    el.innerHTML = DATA.gdzsCards.map(c => `
      <div class="card">
        <div class="card-title" style="margin-bottom:8px;">${esc(c.title)}</div>
        ${c.points.map(p => `<div class="point-row"><span class="point-dot">•</span><span>${esc(p)}</span></div>`).join("")}
      </div>
    `).join("");
  }

  function renderBook() {
    const cats = ["Все", "СИЗ и снаряжение", "Стволы и пена", "Рукава и арматура", "Лестницы и инструмент"];
    const q = state.bookQuery.trim().toLowerCase();
    const list = DATA.bookItems.filter(it => {
      if (state.bookCat !== "Все" && it.category !== state.bookCat) return false;
      if (!q) return true;
      return it.title.toLowerCase().includes(q) || it.purpose.toLowerCase().includes(q) || it.specs.some(s => s.toLowerCase().includes(q));
    });
    const el = document.getElementById("mainContent");
    el.innerHTML = `
      <input class="search-input" id="bookSearch" placeholder="Поиск по Книге Нач.Отряда..." value="${esc(state.bookQuery)}" />
      <div class="filter-bar">${cats.map(c => `<button class="filter-pill ${state.bookCat === c ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      ${list.map(item => `
        <div class="card">
          <div class="card-top">
            <div>
              <div class="card-title">${esc(item.title)}</div>
              <div class="card-cat">${esc(item.category)}</div>
            </div>
            <span class="badge">${esc(item.pages)}</span>
          </div>
          ${renderImages(item.images)}
          <div class="section-label">Назначение</div>
          <div style="font-size:14px;">${esc(item.purpose)}</div>
          <div class="section-label">ТТХ</div>
          ${item.specs.map(s => `<div class="point-row"><span class="point-dot">•</span><span>${esc(s)}</span></div>`).join("")}
          <div class="testing-box">
            <div class="section-label">Испытания и проверки</div>
            <div style="font-size:14px;">${esc(item.testing)}</div>
          </div>
        </div>
      `).join("")}
    `;
    const inp = document.getElementById("bookSearch");
    inp.oninput = () => {
      state.bookQuery = inp.value;
      const pos = inp.selectionStart;
      renderBook();
      const inp2 = document.getElementById("bookSearch");
      inp2.focus();
      inp2.setSelectionRange(pos, pos);
    };
    el.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => { state.bookCat = b.dataset.cat; renderBook(); });
  }


  function daysFromAnchor(dateObj) {
    const a = Date.UTC(2026, 0, 1);
    const b = Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
    return Math.round((b - a) / 86400000);
  }
  function dateKeyStr(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  function guardForDate(dateObj) {
    const diff = daysFromAnchor(dateObj);
    return (((diff + state.cycleOffset) % 4) + 4) % 4 + 1;
  }
  function isCustomShift(dateObj) {
    return state.customDates.has(dateKeyStr(dateObj));
  }
  function isAnyMyShift(dateObj) {
    return guardForDate(dateObj) === state.myGuard || isCustomShift(dateObj);
  }
  function saveCustomDates() {
    saveVal("shift_custom_dates_v3", Array.from(state.customDates).sort().join("|"));
  }
  function syncAndroidNotifications() {
    if (!state.notifyBeforeShift) {
      if (window.AndroidBridge && window.AndroidBridge.cancelShiftNotifications) {
        window.AndroidBridge.cancelShiftNotifications();
      }
      state.notifyStatus = "Уведомления отключены";
      return;
    }
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const items = [];
    for (let offset = 1; offset <= 45; offset++) {
      const shiftDate = new Date(todayStart.getTime() + offset * 86400000);
      if (!isAnyMyShift(shiftDate)) continue;
      const fireDate = new Date(shiftDate.getTime() - 86400000);
      fireDate.setHours(8, 0, 0, 0);
      if (fireDate.getTime() <= now.getTime()) continue;
      const isExtra = isCustomShift(shiftDate) && guardForDate(shiftDate) !== state.myGuard;
      items.push({
        id: offset,
        triggerAtMillis: fireDate.getTime(),
        title: isExtra ? "Завтра доп. смена (4 ПСЧ)" : `Завтра смена — ${state.myGuard} караул`,
        body: `Заступление завтра в 08:00 (${dateKeyStr(shiftDate)}). Проверь форму и снаряжение.`
      });
    }
    if (window.AndroidBridge && window.AndroidBridge.scheduleShiftNotifications) {
      window.AndroidBridge.scheduleShiftNotifications(JSON.stringify(items));
    }
    state.notifyStatus = `Запланировано уведомлений: ${items.length} (в 08:00 за сутки)`;
  }
  function calibrateTodayGuard(g) {
    const diff = daysFromAnchor(new Date());
    state.cycleOffset = ((((g - 1) - diff) % 4) + 4) % 4;
    saveVal("shift_cycle_offset_v3", state.cycleOffset);
    if (state.notifyBeforeShift) syncAndroidNotifications();
  }
  function fmtDur(mins) {
    const h = Math.floor(mins / 60), m = mins % 60;
    if (h > 0 && m > 0) return `${h} ч ${m} мин`;
    if (h > 0) return `${h} ч`;
    return `${m} мин`;
  }
  function slotContains(slot, min) {
    return slot.startMin < slot.endMin
      ? (min >= slot.startMin && min < slot.endMin)
      : (min >= slot.startMin || min < slot.endMin);
  }
  function slotDuration(slot) {
    return slot.startMin < slot.endMin ? (slot.endMin - slot.startMin) : (1440 - slot.startMin + slot.endMin);
  }
  function slotElapsed(slot, min) {
    if (slot.startMin < slot.endMin) return Math.max(0, min - slot.startMin);
    return min >= slot.startMin ? (min - slot.startMin) : (1440 - slot.startMin + min);
  }

  function renderCalendar() {
    const MONTHS = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
    const MONTHS_GEN = ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
    const WD_FULL = ["воскресенье","понедельник","вторник","среда","четверг","пятница","суббота"];
    const WDS = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];

    const firstDay = new Date(state.calYear, state.calMonth, 1);
    const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();
    const leadEmpty = (firstDay.getDay() + 6) % 7;

    const today = new Date();
    const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
    const selKey = `${state.calSelected.getFullYear()}-${state.calSelected.getMonth()}-${state.calSelected.getDate()}`;

    let shiftsCount = 0;
    let cellsHtml = "";
    for (let i = 0; i < leadEmpty; i++) cellsHtml += `<div></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(state.calYear, state.calMonth, d);
      const g = guardForDate(dt);
      const isReg = g === state.myGuard;
      const isExtra = !isReg && isCustomShift(dt);
      if (isReg || isExtra) shiftsCount++;
      const k = `${state.calYear}-${state.calMonth}-${d}`;
      const cls = [
        "cal-day",
        isReg ? "my-shift" : "",
        isExtra ? "extra-shift" : "",
        k === todayKey ? "today" : "",
        k === selKey ? "selected" : ""
      ].filter(Boolean).join(" ");
      cellsHtml += `<button class="${cls}" data-day="${d}"><span class="cal-day-num">${d}</span><span class="cal-day-g">${isExtra ? `+${g}к` : `${g}к`}</span></button>`;
    }

    const selG = guardForDate(state.calSelected);
    const selIsExtra = selG !== state.myGuard && isCustomShift(state.calSelected);
    let until = 0;
    if (!isAnyMyShift(state.calSelected)) {
      for (let off = 1; off <= 31; off++) {
        const dNext = new Date(state.calSelected.getTime() + off * 86400000);
        if (isAnyMyShift(dNext)) { until = off; break; }
      }
    }
    const selTitle = `${state.calSelected.getDate()} ${MONTHS_GEN[state.calSelected.getMonth()]}, ${WD_FULL[state.calSelected.getDay()]}`;
    const todayG = guardForDate(today);

    // Live schedule calculation
    const nowMin = today.getHours() * 60 + today.getMinutes();
    const activeIdx = Math.max(0, DAILY_SCHEDULE.findIndex(s => slotContains(s, nowMin)));
    const activeSlot = DAILY_SCHEDULE[activeIdx];
    const nextSlot = DAILY_SCHEDULE[(activeIdx + 1) % DAILY_SCHEDULE.length];
    const dur = slotDuration(activeSlot);
    const elap = slotElapsed(activeSlot, nowMin);
    const rem = Math.max(0, dur - elap);
    const pct = Math.min(100, Math.max(0, Math.round((elap / Math.max(1, dur)) * 100)));
    const hh = String(today.getHours()).padStart(2, "0");
    const mm = String(today.getMinutes()).padStart(2, "0");

    const el = document.getElementById("mainContent");
    el.innerHTML = `
      <div class="card">
        <div class="controls-row" style="margin-bottom:10px;">
          <div class="card-title">Мой караул</div>
          <div class="spacer"></div>
          <button class="btn ${state.showCalib ? "accent" : ""}" id="btnCalib">⚙ Сдвиг</button>
        </div>

        <div class="seg-group" style="margin-bottom:6px;">
          ${[1,2,3,4].map(g => `<button class="seg-btn ${state.myGuard === g ? "active" : ""}" data-guard="${g}">${g} кар.</button>`).join("")}
        </div>

        <div class="notify-box">
          <div class="notify-row">
            <span>🔔 Уведомление за сутки до смены (08:00)</span>
            <input type="checkbox" id="chkNotify24" ${state.notifyBeforeShift ? "checked" : ""} style="width:20px;height:20px;accent-color:var(--accent);" />
          </div>
          ${state.notifyStatus ? `<div style="font-size:11px;color:var(--text-sec);margin-top:4px;">${esc(state.notifyStatus)}</div>` : ""}
        </div>

        ${state.showCalib ? `
          <div class="cal-calib-box">
            <div class="input-label">Калибровка графика: какой караул заступил СЕГОДНЯ?</div>
            <div class="seg-group" style="margin-top:6px;">
              ${[1,2,3,4].map(g => `<button class="seg-btn ${todayG === g ? "active" : ""}" data-calib="${g}">${g} кар.</button>`).join("")}
            </div>
          </div>
        ` : ""}

        <div class="cal-nav">
          <button class="cal-nav-btn" id="btnPrevMonth">‹</button>
          <div class="cal-month-title">
            <div class="cal-month-name">${MONTHS[state.calMonth]} ${state.calYear}</div>
            <div class="cal-month-sub">Смен в месяце: ${shiftsCount}</div>
          </div>
          <button class="cal-nav-btn" id="btnNextMonth">›</button>
        </div>

        <div class="cal-grid" style="margin-bottom:4px;">
          ${WDS.map((w, i) => `<div class="cal-wd ${i >= 5 ? "wknd" : ""}">${w}</div>`).join("")}
        </div>
        <div class="cal-grid">${cellsHtml}</div>

        <div class="cal-info-box" style="flex-direction:column;align-items:stretch;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <div style="font-size:14px;font-weight:700;">${esc(selTitle)}</div>
              <div style="font-size:12px;color:${selG === state.myGuard ? "var(--accent)" : (selIsExtra ? "var(--blue)" : "var(--text-sec)")};font-weight:${(selG === state.myGuard || selIsExtra) ? "700" : "400"};">
                ${selG === state.myGuard
                  ? `${selG} караул — Твоя смена по графику (08:00–08:00)`
                  : (selIsExtra
                      ? `Доп. смена (подмена за ${selG} кар., 08:00–08:00)`
                      : `${selG} караул — Выходной (до твоей смены: ${until} дн.)`)}
              </div>
            </div>
            <button class="btn" id="btnCalToday">Сегодня</button>
          </div>
          ${selG !== state.myGuard ? `
            <button class="cal-extra-btn ${selIsExtra ? "rem" : "add"}" id="btnToggleExtra">
              ${selIsExtra ? "− Убрать поставленную смену" : "+ Поставить смену на эту дату"}
            </button>
          ` : ""}
        </div>
      </div>

      <div class="card">
        <div class="controls-row" style="margin-bottom:10px;">
          <div class="card-title">🕒 Распорядок дня караула</div>
          <div class="spacer"></div>
          <span class="badge">${hh}:${mm}</span>
        </div>

        <div class="sched-now-card">
          <div class="sched-now-top">
            <span>СЕЙЧАС ПО РАСПОРЯДКУ</span>
            <span>${esc(activeSlot.time)}</span>
          </div>
          <div class="sched-now-title">${esc(activeSlot.title)}</div>
          <div class="sched-now-desc">${esc(activeSlot.details)}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="sched-now-meta">
            <span style="color:var(--accent);font-weight:700;">Осталось: ${fmtDur(rem)}</span>
            <span style="color:var(--text-sec);text-align:right;">Далее: ${esc(nextSlot.title)}</span>
          </div>
        </div>

        ${DAILY_SCHEDULE.map(slot => {
          const isCur = slot.id === activeSlot.id;
          const isExp = state.expandedSlotId === slot.id;
          return `
            <div class="sched-row ${isCur ? "active" : ""}" data-slot="${slot.id}">
              <div class="sched-row-top">
                <span class="sched-time">${esc(slot.time)}</span>
                <span class="sched-title">${esc(slot.title)}</span>
                ${isCur ? `<span class="sched-now-pill">СЕЙЧАС</span>` : `<span style="color:var(--text-sec);font-size:11px;">${isExp ? "▲" : "▼"}</span>`}
              </div>
              ${isExp ? `<div class="sched-details">${esc(slot.details)}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;

    document.getElementById("btnCalib").onclick = () => { state.showCalib = !state.showCalib; renderCalendar(); };
    document.getElementById("chkNotify24").onchange = (e) => {
      state.notifyBeforeShift = e.target.checked;
      saveVal("shift_notify_24h_v3", state.notifyBeforeShift ? "1" : "0");
      syncAndroidNotifications();
      renderCalendar();
    };
    el.querySelectorAll("[data-guard]").forEach(b => b.onclick = () => {
      state.myGuard = Number(b.dataset.guard);
      saveVal("shift_my_guard_v3", state.myGuard);
      if (state.notifyBeforeShift) syncAndroidNotifications();
      renderCalendar();
    });
    el.querySelectorAll("[data-calib]").forEach(b => b.onclick = () => {
      calibrateTodayGuard(Number(b.dataset.calib));
      renderCalendar();
    });
    document.getElementById("btnPrevMonth").onclick = () => {
      state.calMonth--;
      if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
      renderCalendar();
    };
    document.getElementById("btnNextMonth").onclick = () => {
      state.calMonth++;
      if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
      renderCalendar();
    };
    document.getElementById("btnCalToday").onclick = () => {
      const n = new Date();
      state.calYear = n.getFullYear();
      state.calMonth = n.getMonth();
      state.calSelected = new Date(n.getFullYear(), n.getMonth(), n.getDate());
      renderCalendar();
    };
    const btnExtra = document.getElementById("btnToggleExtra");
    if (btnExtra) {
      btnExtra.onclick = () => {
        const k = dateKeyStr(state.calSelected);
        if (state.customDates.has(k)) state.customDates.delete(k);
        else state.customDates.add(k);
        saveCustomDates();
        if (state.notifyBeforeShift) syncAndroidNotifications();
        renderCalendar();
      };
    }
    el.querySelectorAll("[data-day]").forEach(b => b.onclick = () => {
      state.calSelected = new Date(state.calYear, state.calMonth, Number(b.dataset.day));
      renderCalendar();
    });
    el.querySelectorAll("[data-slot]").forEach(r => r.onclick = () => {
      const id = Number(r.dataset.slot);
      state.expandedSlotId = state.expandedSlotId === id ? null : id;
      renderCalendar();
    });
  }

  function renderMain() {
    switch (state.tab) {
      case "prep": renderPrep(); break;
      case "calendar": renderCalendar(); break;
      case "roster": renderRoster(); break;
      case "calc": renderCalc(); break;
      case "ttx": renderTrucks(); break;
      case "nozzles": renderEquipList(DATA.nozzles, ["Все", "Ручные водяные", "Лафетные", "Пенные и ГПС"], "nozzleCat", () => renderMain()); break;
      case "hoses": renderEquipList(DATA.hoses, ["Все", "Напорные", "Всасывающие", "Напорно-всасывающие"], "hoseCat", () => renderMain()); break;
      case "gdzs": renderGDZS(); break;
      case "book": renderBook(); break;
    }
  }

  renderTabs();
  renderMain();
  setInterval(() => {
    if (state.tab === "calendar") renderCalendar();
  }, 30000);
})();
