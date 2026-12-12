// js/footer.js – Fußzeile + Rückruf-Formular (Netlify Forms). Styles: assets/css/site.css
(function () {
  const html = `
<footer class="site-footer" id="kontakt">
  <div class="footer-inner">
    <div class="footer-grid">
      <div class="footer-left">
        <img class="ft-logo" src="/assets/images/logos/logo-badge.jpg" width="284" height="52" alt="Artex-Trans Autoagentur" loading="lazy">
        <h3>Kontakt</h3>
        <p>
          Norderneystraße 7<br>
          28217 Bremen<br>
          Deutschland
        </p>
        <p>Tel.: <a href="tel:+494213965171">+49 (0) 421 3965171</a></p>
        <p>E-Mail: <a href="mailto:info@artex-trans.de">info@artex-trans.de</a></p>
        <p class="ft-hours">
          <strong>Öffnungszeiten:</strong><br>
          Montag – Freitag: 10:00 – 18:00 Uhr<br>
          Samstag: 11:00 – 15:00 Uhr<br>
          Sonntag: Geschlossen
        </p>
      </div>

      <div class="footer-right">
        <h3>Rückruf-Service</h3>

        <!-- Netlify Forms -->
        <form id="atx-callback-form"
              name="callback"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              action="/danke">

          <!-- required by Netlify -->
          <input type="hidden" name="form-name" value="callback">

          <!-- honeypot (spam trap) -->
          <p style="display:none;">
            <label>Bitte nicht ausfüllen: <input name="bot-field" autocomplete="off"></label>
          </p>

          <!-- extra context -->
          <input type="hidden" name="source" value="Footer Rückruf-Service">

          <div class="f-row">
            <div class="f-col">
              <label for="f_name">Ihr Name</label>
              <input id="f_name" class="f-input" name="name" type="text" placeholder="Ihr Name" required>
            </div>
            <div class="f-col">
              <label for="f_phone">Ihre Telefonnummer</label>
              <input id="f_phone" class="f-input" name="phone" type="tel" placeholder="Ihre Telefonnummer" required>
            </div>
          </div>

          <div class="f-col">
            <label for="f_mail">Ihre E-Mail</label>
            <input id="f_mail" class="f-input" name="email" type="email" placeholder="Ihre E-Mail" required>
          </div>

          <div class="f-col">
            <label for="f_msg">Ihre Nachricht</label>
            <textarea id="f_msg" class="f-textarea" name="msg" placeholder="Ihre Nachricht"></textarea>
          </div>

          <div class="f-actions">
            <button type="submit" class="btn-primary">Senden</button>
            <a href="tel:+494213965171" class="btn-ghost">Kontaktiere uns</a>
          </div>

          <p class="f-note">
            Mit dem Absenden stimmen Sie zu, dass wir Sie zum Zweck der Kontaktaufnahme zurückrufen dürfen.
          </p>

          <p id="atx-form-note" style="display:none;color:#6b7280;margin-top:8px">
            Danke! Wir melden uns zeitnah.
          </p>
        </form>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© ARTEX-TRANS Autoagentur</span>
      <a href="/datenschutz">Datenschutz</a>
      <a href="/agb">AGB</a>
      <a href="/impressum">Impressum</a>
    </div>
  </div>
</footer>`;


  function encodeForm(formEl) {
    const fd = new FormData(formEl);
    const params = new URLSearchParams();
    for (const [k, v] of fd.entries()) params.append(k, v);
    return params.toString();
  }

  function render() {
    // HTML einfügen
    const target = document.getElementById("footer");
    if (target) target.innerHTML = html;
    else document.body.insertAdjacentHTML("beforeend", html);

    // --- Formular -> Netlify Forms (AJAX) ---
    const form = document.getElementById("atx-callback-form");
    const note = document.getElementById("atx-form-note");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector("button[type='submit']");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Wird gesendet...";
      }
      if (note) {
        note.style.display = "none";
        note.style.color = "#6b7280";
        note.textContent = "Danke! Wir melden uns zeitnah.";
      }

      try {
        // ✅ WICHTIG: Payload erzeugen
        const body = encodeForm(form);

        // ✅ Auf aktueller Seite posten (robuster bei Multi-Page)
        const postUrl = window.location.pathname || "/";

        const res = await fetch(postUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "Accept": "application/json"
          },
          body
        });

        // ✅ Netlify AJAX: i.d.R. 200/201
        if (![200, 201].includes(res.status)) {
          const t = await res.text().catch(() => "");
          throw new Error("HTTP " + res.status + " " + t);
        }

        form.reset();
        if (note) {
          note.style.display = "block";
          note.style.color = "#16a34a";
          note.textContent = "Danke! Ihre Anfrage wurde versendet.";
        }

        // Optional: Weiterleitung zur Danke-Seite
        // window.location.href = "/danke/";

      } catch (err) {
        console.error("Netlify Forms Fehler:", err);
        if (note) {
          note.style.display = "block";
          note.style.color = "#b91c1c";
          note.textContent = "Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.";
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Senden";
        }
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();


// --- Schnellkontakt (Telefon + WhatsApp) – Styles in assets/css/site.css ---
(function () {
  const wrap = document.createElement('div');
  wrap.className = 'qc-wrap';
  wrap.innerHTML = `
    <ul class="qc-list" aria-label="Schnellkontakt">
      <li class="qc-item">
        <a class="qc-btn qc-phone" href="tel:+491712759067"
           aria-label="Anrufen: +49 171 2759067" rel="nofollow">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6.6 10.8c1.4 2.7 3.9 5.1 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.3 1 .3 2 .5 3.1.5.7 0 1.3.6 1.3 1.3v3.5c0 .7-.6 1.3-1.3 1.3C9.9 21.5 2.5 14.1 2.5 4.3c0-.7.6-1.3 1.3-1.3H7c.7 0 1.3.6 1.3 1.3 0 1.1.2 2.1.5 3.1.1.4 0 .9-.3 1.2L6.6 10.8z" fill="#fff"/>
          </svg>
        </a>
        <span class="qc-label" role="presentation">Anrufen</span>
      </li>

      <li class="qc-item">
        <a class="qc-btn qc-wa"
           href="https://wa.me/491712759067?text=Hallo%20Artex-Trans%2C%20ich%20habe%20eine%20Frage."
           target="_blank" rel="noopener nofollow"
           aria-label="WhatsApp Nachricht senden">
          <img src="/assets/images/footer/whatsapp.png" alt="" width="52" height="52" loading="lazy">
        </a>
        <span class="qc-label" role="presentation">WhatsApp</span>
      </li>
    </ul>

    <button class="qc-toggle" type="button"
            aria-label="Schnellkontakt öffnen" aria-expanded="false">
      <img class="qc-chat-icon" src="/assets/images/footer/chat.png" alt="" width="28" height="28">
      <svg class="qc-close-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>
  `;
  document.body.appendChild(wrap);

  const toggle = wrap.querySelector('.qc-toggle');

  toggle.addEventListener('click', () => {
    const open = wrap.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Schnellkontakt schließen' : 'Schnellkontakt öffnen');
  });

  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target) && wrap.classList.contains('open')) {
      wrap.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Schnellkontakt öffnen');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && wrap.classList.contains('open')) {
      wrap.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Schnellkontakt öffnen');
    }
  });
})();


// --- Elfsight-Widgets: Lade-Platzhalter entfernen, sobald das Widget sichtbar ist ---
(function () {
  function watch() {
    document.querySelectorAll(".widget-slot").forEach(function (slot) {
      function done() { slot.classList.add("is-loaded"); }
      var mo = new MutationObserver(function () {
        var app = slot.querySelector('[class*="elfsight-app"]');
        if (app && app.offsetHeight > 60) { done(); mo.disconnect(); }
      });
      mo.observe(slot, { childList: true, subtree: true });
      setTimeout(function () { done(); mo.disconnect(); }, 12000);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch);
  else watch();
})();

// --- Google Maps erst nach Klick laden (2-Klick-Lösung) ---
(function () {
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".map-consent-btn");
    if (!btn) return;
    var box = btn.closest(".map-consent");
    var f = document.createElement("iframe");
    f.src = box.getAttribute("data-src");
    f.title = box.getAttribute("data-title") || "Karte";
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.allowFullscreen = true;
    box.innerHTML = "";
    box.classList.add("is-live");
    box.appendChild(f);
  });
})();
