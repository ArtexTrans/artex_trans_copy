/* ==========================================================================
   Artex-Trans – Kopfzeile
   Wird direkt nach <div id="header"></div> (ohne defer) geladen, damit die
   Kopfzeile sofort beim ersten Bildaufbau da ist. Styles: assets/css/site.css
   ========================================================================== */
(function () {
  var MOBILE_DE = "https://home.mobile.de/ARTEXTRANSGBR";
  var INSTAGRAM = "https://www.instagram.com/artextrans/";

  var ICON = {
    pin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.6 7H4v.6l8 5.6 8-5.6V7h-.6L12 12.2z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8z"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a2 2 0 0 1 2-2zm2.1 0h9.8l-1.2-3.6a.5.5 0 0 0-.5-.4H8.8a.5.5 0 0 0-.5.4L7.1 11zM7 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>'
  };

  var TITLES = {
    "index.html": "Willkommen",
    "unser_autohaus.html": "Unser Autohaus",
    "fahrzeugbestand.html": "Unser Fahrzeugbestand",
    "kontakt.html": "Kontakt",
    "terminbuchung.html": "Terminbuchung",
    "service_inzahlungnahme.html": "Inzahlungnahme",
    "service_export.html": "Zulassung & Export",
    "service_aufbereitung.html": "KFZ-Aufbereitung",
    "garantie.html": "Garantie",
    "impressum.html": "Impressum",
    "agb.html": "AGB",
    "datenschutz.html": "Datenschutz",
    "danke.html": "Vielen Dank"
  };
  var SERVICE_PAGES = ["service_inzahlungnahme.html", "service_export.html", "service_aufbereitung.html", "garantie.html"];

  // Aktuelle Seite bestimmen (auch für Netlify "Pretty URLs" ohne .html)
  var path = window.location.pathname.toLowerCase().replace(/\/+$/, "");
  var file = path.substring(path.lastIndexOf("/") + 1) || "index.html";
  if (file.indexOf(".") === -1) file += ".html";
  var pageTitle = TITLES[file] || (document.title.split("–")[0].trim() || "Artex-Trans");

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function navLink(href, label) {
    var active = (href.replace(/^\//, "").toLowerCase() + ".html") === file ? " is-active" : "";
    var aria = active ? ' aria-current="page"' : "";
    return '<a class="hdr-link' + active + '"' + aria + ' href="' + href + '">' + label + "</a>";
  }
  function ddItem(href, label) {
    var active = (href.replace(/^\//, "").toLowerCase() + ".html") === file ? " is-active" : "";
    var aria = active ? ' aria-current="page"' : "";
    return '<a class="hdr-dd-item' + active + '"' + aria + ' role="menuitem" href="' + href + '">' + label + "</a>";
  }
  var serviceActive = SERVICE_PAGES.indexOf(file) !== -1 ? " is-active" : "";

  var html =
    '<header class="atx-header" id="siteHeader">' +
      '<div class="hdr-top hdr-collapse"><div>' +
        '<div class="hdr-top-inner">' +
          '<span class="hdr-top-item hdr-top-addr">' + ICON.pin + "Norderneystraße 7, 28217 Bremen</span>" +
          '<a class="hdr-top-item" href="mailto:info@artex-trans.de">' + ICON.mail + "info@artex-trans.de</a>" +
          '<a class="hdr-top-item" href="tel:+494213965171">' + ICON.phone + "+49 421 3965171</a>" +
          '<a class="hdr-top-item hdr-top-insta" href="' + INSTAGRAM + '" target="_blank" rel="noopener">' + ICON.insta + "@artextrans</a>" +
        "</div>" +
      "</div></div>" +

      '<div class="hdr">' +
        '<a class="hdr-logo" href="/" aria-label="Artex-Trans – zur Startseite">' +
          '<img src="/assets/images/logos/logo-badge.jpg" width="284" height="52" alt="Artex-Trans Autoagentur" fetchpriority="high" decoding="sync">' +
        "</a>" +

        '<button class="hdr-burger" type="button" aria-label="Menü öffnen" aria-controls="mainNav" aria-expanded="false">' +
          "<span></span><span></span><span></span>" +
        "</button>" +

        '<nav class="hdr-nav" id="mainNav" aria-label="Hauptnavigation">' +
          navLink("/unser_autohaus", "Unser Autohaus") +
          navLink("/fahrzeugbestand", "Fahrzeugbestand") +
          '<div class="hdr-dd" data-dd>' +
            '<button class="hdr-dd-toggle' + serviceActive + '" type="button" aria-haspopup="true" aria-expanded="false">' +
              'Service <svg class="dd-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
            "</button>" +
            '<div class="hdr-dd-menu" role="menu">' +
              ddItem("/service_inzahlungnahme", "Inzahlungnahme") +
              ddItem("/service_export", "Zulassung &amp; Export") +
              ddItem("/service_aufbereitung", "KFZ-Aufbereitung") +
              ddItem("/garantie", "Garantie") +
            "</div>" +
          "</div>" +
          navLink("/kontakt", "Kontakt") +
          navLink("/terminbuchung", "Terminbuchung") +

          '<a class="hdr-cta hdr-cta-desk" href="' + MOBILE_DE + '" target="_blank" rel="noopener">' +
            '<img src="/assets/images/emojis/mobile.png" alt="" width="18" height="18">Fahrzeugauswahl' +
          "</a>" +
          '<a class="hdr-cta hdr-cta-menu" href="' + MOBILE_DE + '" target="_blank" rel="noopener">' +
            ICON.car + "Fahrzeugauswahl (mobile.de)" +
          "</a>" +
          '<a class="hdr-cta hdr-cta-menu" href="' + INSTAGRAM + '" target="_blank" rel="noopener">' +
            ICON.insta + "Folge uns auf Instagram" +
          "</a>" +
        "</nav>" +
      "</div>" +

      '<div class="hdr-title hdr-collapse"><div>' +
        '<div class="hdr-title-inner">– ' + esc(pageTitle) + " –</div>" +
      "</div></div>" +

      '<div class="hdr-backdrop" aria-hidden="true"></div>' +
    "</header>";

  // ---- Einfügen ----
  var mount = document.getElementById("header");
  if (mount) {
    mount.outerHTML = html;
  } else {
    document.body.insertAdjacentHTML("afterbegin", html);
  }

  var root = document.documentElement;
  var body = document.body;
  var header = document.getElementById("siteHeader");
  var burger = header.querySelector(".hdr-burger");
  var backdrop = header.querySelector(".hdr-backdrop");
  var nav = document.getElementById("mainNav");
  var dd = header.querySelector("[data-dd]");
  var ddToggle = dd.querySelector(".hdr-dd-toggle");
  var mqMobile = window.matchMedia("(max-width: 1180px)");

  // ---- Höhe der Kopfzeile -> Abstand für den Seiteninhalt ----
  function setOffset() {
    if (!header.classList.contains("is-shrink")) {
      root.style.setProperty("--hdr-offset", header.offsetHeight + "px");
    }
    root.style.setProperty("--hdr-live", header.offsetHeight + "px");
  }
  setOffset();

  // ---- Schrumpfen beim Scrollen ----
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var shrink = window.scrollY > 40;
      if (shrink !== header.classList.contains("is-shrink")) {
        header.classList.toggle("is-shrink", shrink);
        // nach der Animation die tatsächliche Höhe übernehmen (für das Handy-Menü)
        setTimeout(setOffset, 320);
      }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      setOffset();
      if (!mqMobile.matches) closeMenu();
    }, 120);
  });
  // Schriften können die Höhe noch minimal ändern
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setOffset);
  window.addEventListener("load", setOffset);

  // ---- Dropdown ----
  function setDD(open) {
    dd.classList.toggle("open", open);
    ddToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  ddToggle.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    setDD(!dd.classList.contains("open"));
  });
  document.addEventListener("click", function (e) {
    if (!dd.contains(e.target)) setDD(false);
  });

  // ---- Handy-Menü ----
  function openMenu() {
    setOffset();
    body.classList.add("menu-open");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Menü schließen");
    root.style.overflow = "hidden";
  }
  function closeMenu() {
    body.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Menü öffnen");
    root.style.overflow = "";
    setDD(false);
  }
  burger.addEventListener("click", function () {
    body.classList.contains("menu-open") ? closeMenu() : openMenu();
  });
  backdrop.addEventListener("click", closeMenu);
  nav.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (a && mqMobile.matches) closeMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeMenu(); setDD(false); }
  });

  // ---- Fahrzeugbestand schneller machen ----
  // Sobald der Browser Leerlauf hat, werden die Seite und das Instagram-Widget
  // (Elfsight) schon im Hintergrund vorgeladen. Beim Klick ist dann alles da.
  function warmUp() {
    if (navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ""))) return;
    var hints = [
      ["preconnect", "https://elfsightcdn.com", false],
      ["preconnect", "https://core.service.elfsight.com", true],
      ["prefetch", "https://elfsightcdn.com/platform.js", false]
    ];
    if (file !== "fahrzeugbestand.html") hints.push(["prefetch", "/fahrzeugbestand", false]);
    hints.forEach(function (h) {
      var l = document.createElement("link");
      l.rel = h[0];
      l.href = h[1];
      if (h[2]) l.crossOrigin = "anonymous";
      document.head.appendChild(l);
    });
  }
  function scheduleWarmUp() {
    setTimeout(function () {
      if ("requestIdleCallback" in window) window.requestIdleCallback(warmUp, { timeout: 3000 });
      else warmUp();
    }, 1200);
  }
  if (document.readyState === "complete") scheduleWarmUp();
  else window.addEventListener("load", scheduleWarmUp);
})();
