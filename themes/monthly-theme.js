(function initializeMonthlyTheme() {
  "use strict";

  const THEME_VERSION = "7.6.3-ano-nuevo-2027";
  const SEPTEMBER_CHARACTER = "assets/biometrimss-charro-septiembre-v1.png";
  const themes = [
    ["enero", "Año Nuevo", "✦"],
    ["febrero", "Amor y amistad", "♥"],
    ["marzo", "Primavera", "✿"],
    ["abril", "Día del Niño", "★"],
    ["mayo", "Día de las Madres", "✿"],
    ["junio", "Día del Papá", "●"],
    ["julio", "Nómina y fondo de ahorro", "✦"],
    ["agosto", "Regreso a clases", "✎"],
    ["septiembre", "¡Viva México!", "✦"],
    ["octubre", "Halloween", "◒"],
    ["noviembre", "Día de Muertos", "✿"],
    ["diciembre", "Navidad", "✦"]
  ];

  function getTheme() {
    const requested = new URLSearchParams(window.location.search).get("theme");
    const byRequest = themes.find(([id]) => id === String(requested || "").toLowerCase());
    if (byRequest) return byRequest;
    const now = new Date();
    // Fin de año: del 26 al 31 de diciembre y todo enero, Año Nuevo.
    if (now.getMonth() === 0 || (now.getMonth() === 11 && now.getDate() >= 26)) {
      return themes.find(([id]) => id === "enero");
    }
    // La temporada visual navideña es independiente del mes operativo real.
    if (document.documentElement.dataset.seasonTheme === "christmas") {
      return themes.find(([id]) => id === "diciembre");
    }
    return themes[now.getMonth()];
  }

  function ensureSeasonalStyles(id) {
    if (!["septiembre", "octubre", "noviembre", "diciembre"].includes(id)) return;
    const previous = document.getElementById("septemberVivaStyles");
    if (previous) previous.remove();
    const link = document.createElement("link");
    link.id = "septemberVivaStyles";
    link.rel = "stylesheet";
    link.href = `themes/september-viva.css?v=${THEME_VERSION}&cb=${Date.now()}`;
    document.head.append(link);
    if (id !== "septiembre") {
      const q4 = document.createElement("link");
      q4.id = "q4SeasonalStyles";
      q4.rel = "stylesheet";
      q4.href = `themes/q4-seasonal.css?v=${THEME_VERSION}&cb=${Date.now()}`;
      document.head.append(q4);
    }
  }

  function make(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    if (text) el.textContent = text;
    el.setAttribute("aria-hidden", "true");
    return el;
  }

  function normalizePermissionLabels() {
    const justifiedStat = document.getElementById("statJustified");
    const justifiedCard = justifiedStat && justifiedStat.closest(".stat-card");
    const justifiedLabel = justifiedCard && justifiedCard.querySelector("span:last-child");
    if (justifiedLabel) justifiedLabel.textContent = "Permisos";

    const select = document.getElementById("statusOverride");
    if (!select) return;
    const legacy = select.querySelector('option[value="justificada"]');
    if (legacy) {
      legacy.textContent = "Permiso (registro anterior)";
      legacy.hidden = true;
    }
    const permission = select.querySelector('option[value="permiso"]');
    if (permission) permission.textContent = "Permiso / incidencia justificada";
  }

  function chooseSeptemberCharacter(target) {
    target.src = `${SEPTEMBER_CHARACTER}?v=${THEME_VERSION}`;
    target.classList.add("is-cutout");
  }

  function decorateSeptember() {
    const home = document.getElementById("view-home");
    const header = document.querySelector(".topbar");
    const hero = home && home.querySelector(":scope > .hero-card");
    if (!home || !header || !hero || home.dataset.septemberDecorated === "true") return;
    home.dataset.septemberDecorated = "true";

    const headerArt = make("div", "sep-header-art");
    headerArt.append(make("span", "sep-firework sep-firework-a"));
    headerArt.append(make("span", "sep-firework sep-firework-b"));
    headerArt.append(make("span", "sep-viva", "¡Viva México!"));
    headerArt.append(make("span", "sep-month", "MES DE SEPTIEMBRE"));
    headerArt.append(make("span", "sep-skyline"));
    headerArt.append(make("span", "sep-flag", "🇲🇽"));
    header.append(headerArt);

    const papel = make("div", "sep-papel");
    papel.innerHTML = "<span></span><span></span><span></span><span></span><span></span>";
    hero.prepend(papel);

    const confetti = make("div", "sep-confetti");
    for (let i = 0; i < 12; i += 1) confetti.append(make("i", "sep-confetti-piece"));
    hero.append(confetti);

    const character = document.createElement("img");
    character.className = "sep-character";
    character.alt = "";
    character.setAttribute("aria-hidden", "true");
    character.loading = "eager";
    hero.append(character);
    chooseSeptemberCharacter(character);

    hero.append(make("div", "sep-theme-label", "Tema del mes: ¡Viva México!"));
    hero.append(make("div", "sep-architecture"));

    const period = home.querySelector(":scope > .period-card");
    if (period) period.append(make("span", "sep-ribbon"));

    home.querySelectorAll(":scope > .stats-grid .stat-card").forEach((card, index) => {
      card.append(make("span", `sep-stat-flower sep-stat-flower-${index + 1}`));
    });

    const progress = home.querySelector(":scope > .progress-card");
    if (progress) {
      progress.append(make("span", "sep-progress-firework"));
      progress.append(make("span", "sep-progress-eagle", "◆"));
      progress.append(make("span", "sep-ribbon sep-ribbon-bottom"));
    }
  }

  const Q4_COPY = Object.freeze({
    octubre: { header: "Halloween", theme: "¡Halloween!", slogan: "EL COMPROMISO TAMBIÉN DA VIDA" },
    noviembre: { header: "Día de Muertos", theme: "Día de Muertos", slogan: "HONRAMOS LA VIDA EN CADA GUARDIA" },
    diciembre: { header: "Feliz Navidad", theme: "¡Feliz Navidad!", slogan: "LA SALUD NOS UNE EN CADA TEMPORADA" },
    enero: { header: "Feliz Año Nuevo", theme: "¡Feliz Año Nuevo!", slogan: "UN AÑO NUEVO, LA MISMA ENTREGA" }
  });

  function decorateQ4(id) {
    const copy = Q4_COPY[id];
    const home = document.getElementById("view-home");
    const header = document.querySelector(".topbar");
    const hero = home && home.querySelector(":scope > .hero-card");
    if (!copy || !home || !header || !hero || home.dataset.q4Decorated === id) return;
    home.dataset.q4Decorated = id;

    const headerArt = make("div", `q4-header-art q4-header-art--${id}`);
    headerArt.append(make("span", "q4-header-title", copy.header));
    headerArt.append(make("span", "q4-header-detail"));
    header.append(headerArt);

    const character = make("div", `q4-character q4-character--${id}`);
    hero.append(character);
    if (id === "octubre") {
      const ghosts = make("div", "q4-ghosts");
      for (let i = 0; i < 14; i += 1) ghosts.append(make("span", "q4-ghost", "👻"));
      hero.append(ghosts);
    }
    hero.append(make("div", "q4-theme-label", `Tema del mes: ${copy.theme}`));
    hero.append(make("div", "q4-scene"));

    if (id === "enero") {
      hero.classList.add("q4-enero-hero");
      home.classList.add("q4-enero-home");
    }

    if (id === "diciembre") {
      hero.classList.add("q4-december-hero");
      const home = document.getElementById("view-home");
      if (home) home.classList.add("q4-december-home");
      decorateDecemberScreens(copy);
    }

    const period = home.querySelector(":scope > .period-card");
    if (period) period.append(make("span", "q4-period-art"));
    home.querySelectorAll(":scope > .stats-grid .stat-card").forEach((card) => card.append(make("span", "q4-card-art")));
    const progress = home.querySelector(":scope > .progress-card");
    if (progress) progress.append(make("span", "q4-progress-art"));

    const nav = document.querySelector(".bottom-nav");
    if (nav) nav.dataset.seasonSlogan = copy.slogan;

    const reportLabel = document.getElementById("openDigitalReportLabel");
    const reportTitle = document.getElementById("digitalReportTitle");
    const reportHeading = document.querySelector("#view-report .report-page-heading");
    if (reportLabel) reportLabel.textContent = `Ver informe · ${copy.header}`;
    if (reportTitle) reportTitle.textContent = `Informe · ${copy.header}`;
    if (reportHeading && !reportHeading.querySelector(".q4-report-icons")) {
      const icons = id === "octubre" ? "👻  🎃  👻" : id === "noviembre" ? "✿  🕯️  ✿" : id === "enero" ? "✦  🎆  ✦" : "❄️  🎄  🎁";
      reportHeading.append(make("span", "q4-report-icons", icons));
    }
  }

  function decorateDecemberScreens(copy) {
    const calendar = document.getElementById("view-calendar");
    const history = document.getElementById("view-history");
    if (calendar) {
      calendar.classList.add("q4-december-view", "q4-december-calendar");
      const heading = calendar.querySelector(".page-heading");
      if (heading && !heading.querySelector(".q4-december-heading-art")) {
        heading.append(make("span", "q4-december-heading-art", "❄  🎄  ❄"));
      }
      const toolbar = calendar.querySelector(".calendar-toolbar");
      if (toolbar && !toolbar.querySelector(".q4-december-calendar-gift")) {
        toolbar.append(make("span", "q4-december-calendar-gift", "🎁"));
      }
      const legend = calendar.querySelector(".legend");
      if (legend && !legend.querySelector(".q4-december-calendar-note")) {
        const note = document.createElement("span");
        note.className = "q4-december-calendar-note";
        note.textContent = "Los adornos festivos no cambian la clasificación de guardias.";
        legend.append(note);
      }
    }

    if (history) {
      history.classList.add("q4-december-view", "q4-december-history");
      const heading = history.querySelector(".page-heading");
      if (heading && !heading.querySelector(".q4-december-heading-art")) {
        heading.append(make("span", "q4-december-heading-art", "✦  📋  ✦"));
      }
    }
  }


  function decorateOctoberFinale() {
    const home = document.getElementById("view-home");
    const hero = home && home.querySelector(":scope > .hero-card");
    if (!home || !hero || home.dataset.octoberFinale === "true") return;

    const now = new Date();
    const requested = new URLSearchParams(window.location.search).get("theme");
    const octoberPreview = String(requested || "").toLowerCase() === "octubre";
    const isLateOctober = now.getMonth() === 9 && now.getDate() >= 27;
    if (!isLateOctober && !octoberPreview) return;

    home.dataset.octoberFinale = "true";

    const handoff = document.createElement("aside");
    handoff.className = "q4-handoff";
    handoff.setAttribute("aria-label", "Transición de Halloween a noviembre");

    const kicker = document.createElement("span");
    kicker.className = "q4-handoff-kicker";
    kicker.textContent = "ÚLTIMAS GUARDIAS DE OCTUBRE";

    const stage = document.createElement("div");
    stage.className = "q4-handoff-stage";
    stage.setAttribute("aria-hidden", "true");

    const zombie = make("span", "q4-handoff-zombie");
    const baton = make("span", "q4-handoff-baton");

    const next = document.createElement("div");
    next.className = "q4-handoff-next";

    const zapata = document.createElement("span");
    zapata.className = "q4-next-figure q4-next-zapata";
    zapata.innerHTML = '<i class="q4-zapata-face"></i><b>Zapata</b>';

    const catrin = document.createElement("span");
    catrin.className = "q4-next-figure q4-next-catrin";
    catrin.innerHTML = '<i class="q4-catrin-face">☠</i><b>Catrín</b>';

    next.append(zapata, catrin);
    stage.append(zombie, baton, next);

    const title = document.createElement("strong");
    title.textContent = "El zombi entrega la estafeta a Zapata y al Catrín";

    const copy = document.createElement("small");
    copy.textContent = "Noviembre se acerca: Día de Muertos y Revolución, sin abandonar Halloween todavía.";

    handoff.append(kicker, stage, title, copy);
    hero.insertAdjacentElement("afterend", handoff);
  }


  // Avatar según el momento del día (solo enero): mañana 6-12,
  // tarde 12-19, noche 19-1, madrugada 1-6, hora local.
  function dayMoment() {
    const forced = new URLSearchParams(window.location.search).get("moment");
    if (["manana", "tarde", "noche", "madrugada"].includes(String(forced || "").toLowerCase())) {
      return String(forced).toLowerCase();
    }
    const h = new Date().getHours();
    if (h >= 6 && h < 12) return "manana";
    if (h >= 12 && h < 19) return "tarde";
    if (h >= 19 || h < 1) return "noche";
    return "madrugada";
  }

  function applyDayMoment() {
    document.documentElement.dataset.dayMoment = dayMoment();
  }

  function applyTheme() {
    const [id, label, symbol] = getTheme();
    document.documentElement.dataset.monthTheme = id;
    document.documentElement.style.setProperty("--theme-symbol", `"${symbol}"`);
    document.documentElement.style.setProperty("--theme-label", `"${label}"`);
    ensureSeasonalStyles(id);
    if (id === "enero") {
      document.documentElement.dataset.seasonTheme = "newyear";
      applyDayMoment();
      window.setInterval(applyDayMoment, 60000);
    }
    const globalTheme = document.createElement("link");
    globalTheme.rel = "stylesheet";
    globalTheme.href = id === "enero"
      ? "themes/enero-global.css?v=1.2.0"
      : "themes/christmas-global.css?v=2.7.0";
    document.head.append(globalTheme);
    normalizePermissionLabels();

    const header = document.querySelector(".topbar");
    if (header && !header.querySelector(".month-decoration")) {
      const decoration = document.createElement("span");
      decoration.className = "month-decoration";
      decoration.setAttribute("aria-hidden", "true");
      header.append(decoration);
    }

    if (id === "septiembre") decorateSeptember();
    else if (Q4_COPY[id]) { decorateQ4(id); if (id === "octubre") decorateOctoberFinale(); }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", applyTheme, { once: true });
  else applyTheme();
}());
