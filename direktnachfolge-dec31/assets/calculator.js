(function () {
  const BG_OST_SUED = new Set(["TI", "ZH", "SG", "TG", "GR", "SZ", "ZG", "SH", "AR", "AI", "GL"]);

  const COPY = {
    de: {
      short_cap: "bis zur Unterschrift",
      short_range_a: "6–12 Wochen",
      short_range_b: "3–6 Monate",
      short_one_a: "Ein Teil des Kaufpreises wird bei der Übergabe bezahlt, der Rest über 24 bis 48 Monate aus dem laufenden Geschäft.",
      short_one_b: "Ein Teil des Kaufpreises bleibt als Darlehen bei Ihnen, den Rest finanziert eine Bank.",
      trackA_badge: "Direkte Übergabe",
      trackA_title: "Kauf mit Zahlung in Etappen",
      trackA_desc: "Bei einem Betrieb dieser Grösse geht die Übergabe ohne Bank am schnellsten. Ich zahle einen Teil des Kaufpreises bei der Übergabe. Den Rest zahle ich über 24 bis 48 Monate aus dem laufenden Geschäft zurück, als Darlehen von Ihnen oder abhängig vom Ergebnis.",
      trackB_badge: "Übergabe mit Bankfinanzierung",
      trackB_title: "Kauf mit einem Darlehen von Ihnen und einer Bank",
      trackB_desc: "Bei einer eingespielten GmbH oder AG mit mehr als CHF 500'000 Umsatz kommt eine Kombination in Frage: Ein Teil des Kaufpreises bleibt als Darlehen bei Ihnen (30–50 %). Den Rest finanziert eine Kantonalbank oder Raiffeisen, mit einer Bürgschaft der zuständigen Bürgschaftsgenossenschaft.",
      timeline_fast: "Etwa 6–12 Wochen bis zum Vertrag. Danach arbeite ich 3–6 Monate mit Ihnen zusammen.",
      timeline_mid: "Etwa 3–6 Monate, weil die Zahlen geprüft werden und Bank und Bürgschaft Zeit brauchen.",
      tax_einzel: "Einzelfirma: Wer 55 oder älter ist und die selbstständige Arbeit ganz aufgibt, kann auf den Gewinn aus dem Verkauf in der Schweiz weniger Steuern zahlen (Art. 37b DBG). Ob das bei Ihnen so ist, klärt Ihr Treuhänder.",
      tax_cap: "GmbH oder AG: Wenn Sie Ihre Anteile aus dem Privatvermögen verkaufen und in der Schweiz wohnen, ist der Gewinn steuerfrei. Das gilt nicht, wenn eine sogenannte indirekte Teilliquidation vorliegt. Das prüft Ihr Treuhänder.",
      bg_ost: "Wenn eine Bank mitfinanziert, ist in Ihrem Kanton die BG OST-SÜD zuständig. Sie bürgt bis CHF 1'000'000.",
      bg_mitte: "Wenn eine Bank mitfinanziert, ist in Ihrem Kanton die BG Mitte zuständig. Sie bürgt bis CHF 1'000'000.",
      val_note: "Den Preis machen wir an dem fest, was der Betrieb über Jahre verdient. Auch zählt, wie stark er an Ihnen hängt. So soll ein Preis entstehen, den der Betrieb tragen kann.",
      upside_none: [
        "Eine einfache, saubere Website aufbauen, damit neue Kunden den Betrieb finden.",
        "Den Eintrag bei Google für die Region in Ordnung bringen."
      ],
      upside_old: [
        "Die bestehende Website für das Handy überarbeiten und die Leistungen klar zeigen.",
        "Den Google-Eintrag und die lokale Suche pflegen, damit die Aufträge weiterkommen."
      ],
      upside_basic: [
        "Dafür sorgen, dass man den Betrieb in der Region bei Google besser findet.",
        "Offerten und Termine so ordnen, dass im Alltag weniger liegen bleibt."
      ],
      upside_active: [
        "Die Kanäle, die heute Anfragen bringen, weiterführen.",
        "Die Abläufe aufschreiben, damit die Einarbeitung ruhig läuft."
      ],
      prefilledEmail: "Ihre Angaben aus dem Rechner stehen unten. Tragen Sie Ihre E-Mail-Adresse oder Telefonnummer ein, dann schicke ich Ihnen die Auswertung.",
      prefilledPhone: "Ihre Angaben aus dem Rechner stehen unten. Tragen Sie Ihre Telefonnummer oder E-Mail-Adresse ein, dann rufe ich Sie für ein kurzes Gespräch an.",
      summaryPrefixEmail: "Rechner-Auswertung (gewünschter Weg: per E-Mail)",
      summaryPrefixPhone: "Rechner-Auswertung (gewünschter Weg: kurzer Rückruf)"
    },
    it: {
      short_cap: "fino alla firma",
      short_range_a: "6–12 settimane",
      short_range_b: "3–6 mesi",
      short_one_a: "Una parte del prezzo viene pagata al passaggio, il resto in 24–48 mesi con quanto produce l'attività.",
      short_one_b: "Una parte del prezzo resta presso di Lei come prestito, il resto lo finanzia una banca.",
      trackA_badge: "Passaggio diretto",
      trackA_title: "Acquisto con pagamento a tappe",
      trackA_desc: "Per un'azienda di queste dimensioni il passaggio senza banca è il più rapido. Pago una parte del prezzo al passaggio. Il resto lo pago in 24–48 mesi con quanto produce l'azienda, come prestito da parte Sua o in base ai risultati.",
      trackB_badge: "Passaggio con finanziamento bancario",
      trackB_title: "Acquisto con un prestito da parte Sua e una banca",
      trackB_desc: "Per una Sagl o SA avviata con oltre CHF 500'000 di fatturato si può usare una combinazione: una parte del prezzo resta presso di Lei come prestito (30–50 %). Il resto lo finanzia BancaStato, una banca cantonale o Raiffeisen, con la garanzia della cooperativa di fideiussione competente.",
      timeline_fast: "Circa 6–12 settimane fino al contratto. Poi lavoro con Lei per 3–6 mesi.",
      timeline_mid: "Circa 3–6 mesi, perché i conti vanno verificati e banca e fideiussione richiedono tempo.",
      tax_einzel: "Ditta individuale: chi ha 55 anni o più e smette del tutto l'attività indipendente, in Svizzera può pagare meno imposte sull'utile della vendita (art. 37b LIFD). Se vale per Lei, lo chiarisce il Suo fiduciario.",
      tax_cap: "Sagl o SA: se vende le Sue quote dal patrimonio privato e risiede in Svizzera, l'utile è esente da imposta. Non vale se si verifica una cosiddetta liquidazione parziale indiretta. Lo verifica il Suo fiduciario.",
      bg_ost: "Se interviene una banca, nel Suo cantone è competente la BG OST-SÜD. Garantisce fino a CHF 1'000'000.",
      bg_mitte: "Se interviene una banca, nel Suo cantone è competente la BG Mitte. Garantisce fino a CHF 1'000'000.",
      val_note: "Il prezzo lo fissiamo su quanto l'azienda guadagna negli anni. Conta anche quanto dipende da Lei. Così deve nascere un prezzo che l'azienda può sostenere.",
      upside_none: [
        "Creare un sito semplice e curato, così i nuovi clienti trovano l'azienda.",
        "Sistemare la scheda Google per la regione."
      ],
      upside_old: [
        "Rifare il sito esistente per il telefono e mostrare chiaramente i servizi.",
        "Curare la scheda Google e la ricerca locale, così gli incarichi continuano ad arrivare."
      ],
      upside_basic: [
        "Fare in modo che l'azienda si trovi meglio su Google nella regione.",
        "Ordinare preventivi e appuntamenti, così nella vita di tutti i giorni resta indietro meno lavoro."
      ],
      upside_active: [
        "Portare avanti i canali che oggi portano richieste.",
        "Mettere per iscritto le procedure, così l'inserimento procede con calma."
      ],
      prefilledEmail: "I Suoi dati del calcolatore sono qui sotto. Inserisca il Suo indirizzo e-mail o il numero di telefono, e Le mando il risultato.",
      prefilledPhone: "I Suoi dati del calcolatore sono qui sotto. Inserisca il Suo numero di telefono o l'indirizzo e-mail, e La chiamo per una breve conversazione.",
      summaryPrefixEmail: "Riepilogo calcolatore (canale richiesto: e-mail)",
      summaryPrefixPhone: "Riepilogo calcolatore (canale richiesto: breve telefonata)"
    },
    en: {
      short_cap: "to signing",
      short_range_a: "6–12 weeks",
      short_range_b: "3–6 months",
      short_one_a: "Part of the price is paid at handover, and the rest over 24 to 48 months from what the business earns.",
      short_one_b: "Part of the price stays with you as a loan, and a bank finances the rest.",
      trackA_badge: "Direct handover",
      trackA_title: "Purchase paid in stages",
      trackA_desc: "For a business of this size, a handover without a bank is the quickest. I pay part of the price at the handover. I pay the rest over 24 to 48 months out of the running business, as a loan from you or tied to results.",
      trackB_badge: "Handover with bank financing",
      trackB_title: "Purchase with a loan from you and a bank",
      trackB_desc: "For an established GmbH or AG with more than CHF 500,000 in revenue, a combination can work: part of the price stays with you as a loan (30–50%). A cantonal bank or Raiffeisen finances the rest, backed by the regional guarantee cooperative.",
      timeline_fast: "About 6–12 weeks to the contract. After that I work with you for 3–6 months.",
      timeline_mid: "About 3–6 months, because the figures are checked and the bank and guarantee take time.",
      tax_einzel: "Sole proprietorship: if you are 55 or older and give up self-employment for good, the gain on the sale can be taxed at a lower rate in Switzerland (Art. 37b DBG). Your fiduciary can tell you whether that applies to you.",
      tax_cap: "GmbH or AG: if you sell your shares from your private assets and live in Switzerland, the gain is tax-free. That does not apply if a so-called indirect partial liquidation occurs. Your fiduciary checks this.",
      bg_ost: "If a bank helps with the financing, BG OST-SÜD is responsible in your canton. It guarantees up to CHF 1,000,000.",
      bg_mitte: "If a bank helps with the financing, BG Mitte is responsible in your canton. It guarantees up to CHF 1,000,000.",
      val_note: "We base the price on what the business earns over the years. How much it depends on you also counts. The price should be one the business can carry.",
      upside_none: [
        "Build a simple, clean website so new customers can find the business.",
        "Sort out the Google listing for the region."
      ],
      upside_old: [
        "Rework the existing website for phones and show the services clearly.",
        "Look after the Google listing and local search so the work keeps coming in."
      ],
      upside_basic: [
        "Make the business easier to find on Google in the region.",
        "Organise quotes and appointments so less gets left undone day to day."
      ],
      upside_active: [
        "Keep the channels that bring enquiries today.",
        "Write down how things are done, so the handover runs calmly."
      ],
      prefilledEmail: "Your calculator details are below. Enter your email address or phone number, and I will send you the result.",
      prefilledPhone: "Your calculator details are below. Enter your phone number or email address, and I will call you for a short conversation.",
      summaryPrefixEmail: "Calculator summary (preferred contact: email)",
      summaryPrefixPhone: "Calculator summary (preferred contact: 15-min callback)"
    }
  };

  function initCalculator(root) {
    const lang = root.dataset.lang || "de";
    const t = COPY[lang] || COPY.de;

    const fields = {
      canton: root.querySelector('[name="calc_canton"]'),
      industry: root.querySelector('[name="calc_industry"]'),
      legal: root.querySelector('[name="calc_legal"]'),
      revenue: root.querySelector('[name="calc_revenue"]'),
      team: root.querySelector('[name="calc_team"]'),
      digital: root.querySelector('[name="calc_digital"]'),
      timeline: root.querySelector('[name="calc_timeline"]')
    };

    const out = {
      badge: root.querySelector("[data-out-badge]"),
      title: root.querySelector("[data-out-title]"),
      desc: root.querySelector("[data-out-desc]"),
      timeline: root.querySelector("[data-out-timeline]"),
      tax: root.querySelector("[data-out-tax]"),
      bg: root.querySelector("[data-out-bg]"),
      val: root.querySelector("[data-out-val]"),
      upside: root.querySelector("[data-out-upside]"),
      range: root.querySelector("[data-out-range]"),
      cap: root.querySelector("[data-out-cap]"),
      one: root.querySelector("[data-out-one]")
    };

    const prefillBtns = root.querySelectorAll("[data-prefill-cta]");
    let lastTrackLabel = t.trackA_badge;

    function render() {
      const canton = fields.canton.value;
      const legal = fields.legal.value;
      const revenue = fields.revenue.value;
      const digital = fields.digital.value;

      const isTrackA = revenue === "150k-300k" || revenue === "300k-500k" || legal === "Einzelfirma";
      lastTrackLabel = isTrackA ? t.trackA_badge : t.trackB_badge;
      out.badge.textContent = lastTrackLabel;
      out.title.textContent = isTrackA ? t.trackA_title : t.trackB_title;
      out.desc.textContent = isTrackA ? t.trackA_desc : t.trackB_desc;
      out.timeline.textContent = isTrackA ? t.timeline_fast : t.timeline_mid;
      out.tax.textContent = legal === "Einzelfirma" ? t.tax_einzel : t.tax_cap;
      out.bg.textContent = BG_OST_SUED.has(canton) ? t.bg_ost : t.bg_mitte;
      out.val.textContent = t.val_note;

      const items = t["upside_" + digital] || t.upside_old;
      if (out.range) {
        out.range.textContent = isTrackA ? t.short_range_a : t.short_range_b;
        out.cap.textContent = t.short_cap;
        out.one.textContent = isTrackA ? t.short_one_a : t.short_one_b;
      }
      out.upside.innerHTML = items.map(function (line) {
        return "<li>" + line + "</li>";
      }).join("");
    }

    function buildSummaryText(channel) {
      const prefix = channel === "phone" ? t.summaryPrefixPhone : t.summaryPrefixEmail;
      return prefix + ": " + lastTrackLabel + " | " + fields.canton.value + " | " + fields.legal.value + " | " + fields.revenue.value + " | Team " + fields.team.value + " | " + fields.timeline.value + ".";
    }


    const sentCalculations = new Set();
    let trackingTimer = null;

    function sendCompletion() {
      clearTimeout(trackingTimer);
      trackingTimer = null;
      try {
        const signature = JSON.stringify(Object.values(fields).map(function (el) { return el ? el.value : ""; }));
        if (sentCalculations.has(signature)) return;
        let path = window.location.pathname.replace(/index\.html$/, "");
        if (!path.endsWith("/")) path += "/";
        const payload = {
          lang: lang,
          page: path,
          track: lastTrackLabel === t.trackA_badge ? "A" : "B",
          revenue_band: fields.revenue.value,
          team_size: fields.team.value,
          timeline: fields.timeline.value,
          canton: fields.canton.value
        };
        const body = JSON.stringify(payload);
        sentCalculations.add(signature);
        const fallback = function () {
          try {
            fetch("/api/calc-event", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: body,
              keepalive: true,
              credentials: "omit"
            }).catch(function () {});
          } catch (e) {}
        };
        let queued = false;
        if (navigator.sendBeacon) {
          try {
            queued = navigator.sendBeacon("/api/calc-event", new Blob([body], { type: "application/json" }));
          } catch (e) {}
        }
        if (!queued) fallback();
      } catch (e) {}
    }

    function onCalculatorChange() {
      render();
      clearTimeout(trackingTimer);
      trackingTimer = setTimeout(sendCompletion, 1500);
    }

    window.addEventListener("pagehide", function () {
      if (trackingTimer !== null) sendCompletion();
    });

    Object.values(fields).forEach(function (el) {
      if (el) el.addEventListener("change", onCalculatorChange);
    });
    render();

    prefillBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        sendCompletion();
        const channel = btn.dataset.channel || "email";
        const summary = buildSummaryText(channel);
        const form = document.querySelector('form[name="nda-anfrage"]');
        if (form) {
          const setVal = function (name, val) {
            const target = form.querySelector('[name="' + name + '"]');
            if (target) target.value = val;
          };
          setVal("canton", fields.canton.value);
          setVal("industry", fields.industry.value);
          setVal("legal_form", fields.legal.value);
          setVal("revenue_band", fields.revenue.value);
          setVal("team_size", fields.team.value);
          setVal("timeline", fields.timeline.value);
          const msgEl = form.querySelector('[name="message"]');
          if (msgEl && (!msgEl.value.trim() || msgEl.dataset.autofilled === "1")) {
            msgEl.value = summary;
            msgEl.dataset.autofilled = "1";
          }
          const note = form.querySelector("[data-prefill-note]");
          if (note) {
            note.textContent = channel === "phone" ? t.prefilledPhone : t.prefilledEmail;
            note.style.display = "block";
          }
          form.scrollIntoView({ behavior: "smooth", block: "start" });
          const focusEl = form.querySelector(channel === "phone" ? '[name="phone"]' : '[name="email"]');
          if (focusEl) {
            setTimeout(function () { focusEl.focus(); }, 350);
          }
        } else {
          const targetUrl = btn.dataset.targetUrl || "/#nda-anfrage";
          const params = new URLSearchParams({
            canton: fields.canton.value,
            industry: fields.industry.value,
            legal_form: fields.legal.value,
            revenue_band: fields.revenue.value,
            team_size: fields.team.value,
            timeline: fields.timeline.value,
            channel: channel,
            message: summary
          });
          window.location.href = targetUrl.split("#")[0] + "?" + params.toString() + "#nda-anfrage";
        }
      });
    });
  }

  function prefillFormFromQuery() {
    const form = document.querySelector('form[name="nda-anfrage"]');
    if (!form || !window.location.search) return;
    const params = new URLSearchParams(window.location.search);
    ["canton", "industry", "legal_form", "revenue_band", "team_size", "timeline", "message"].forEach(function (k) {
      const val = params.get(k);
      const el = form.querySelector('[name="' + k + '"]');
      if (val && el) {
        el.value = val;
        if (k === "message") el.dataset.autofilled = "1";
      }
    });
    const channel = params.get("channel");
    if (channel) {
      const focusEl = form.querySelector(channel === "phone" ? '[name="phone"]' : '[name="email"]');
      if (focusEl) focusEl.focus();
    }
  }

  function initForms() {
    document.querySelectorAll('form[name="nda-anfrage"], form[name="treuhaender-kontakt"]').forEach(function (form) {
      form.addEventListener("submit", function (event) {
        const emailInput = form.querySelector('[name="email"]');
        const phoneInput = form.querySelector('[name="phone"]');
        const statusEl = form.querySelector("[data-form-status]");
        if (emailInput && phoneInput && !emailInput.value.trim() && !phoneInput.value.trim()) {
          event.preventDefault();
          if (statusEl) {
            statusEl.className = "form-status err";
            statusEl.textContent = form.dataset.contactErr || "Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an.";
          }
          emailInput.focus();
          return;
        }
        event.preventDefault();
        const action = form.getAttribute("action") || "/danke";
        const body = new URLSearchParams(new FormData(form)).toString();
        fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body
        })
          .then(function (res) {
            if (res.ok) {
              window.location.href = action;
            } else {
              throw new Error("HTTP " + res.status);
            }
          })
          .catch(function () {
            if (statusEl) {
              statusEl.className = "form-status err";
              statusEl.textContent = form.dataset.submitErr || "Die Übermittlung konnte momentan nicht abgeschlossen werden. Bitte versuchen Sie es erneut.";
            }
          });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-calculator]").forEach(initCalculator);
    prefillFormFromQuery();
    initForms();
  });
})();
