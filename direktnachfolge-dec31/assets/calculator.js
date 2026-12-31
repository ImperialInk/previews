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
      trackA_title: "Direkte Übergabe mit Zahlung in Etappen",
      trackA_desc: "Für einen Betrieb dieser Grösse ist eine direkte Übergabe ohne langes Bankverfahren der schnellste und verlässlichste Weg. Ein Teil des Kaufpreises wird bei der Übergabe bezahlt, der Rest über 24 bis 48 Monate aus dem laufenden Geschäft, als Darlehen von Ihnen oder abhängig vom Ergebnis.",
      trackB_badge: "Übergabe mit Bankfinanzierung",
      trackB_title: "Übergabe mit Darlehen von Ihnen und Finanzierung über Bank und Bürgschaft",
      trackB_desc: "Bei einer etablierten GmbH oder AG mit mehr als CHF 500'000 Umsatz bewährt sich eine Kombination: ein Teil des Kaufpreises bleibt als Darlehen bei Ihnen (30–50 %), den Rest finanziert eine Kantonalbank oder Raiffeisen, abgesichert durch die zuständige Bürgschaftsgenossenschaft.",
      timeline_fast: "ca. 6–12 Wochen bis zum Vertragsabschluss, gefolgt von 3–6 Monaten begleiteter Einarbeitung.",
      timeline_mid: "ca. 3–6 Monate inkl. Prüfung mit Ihrem Treuhänder sowie allfälliger Bank- und Bürgschaftsabklärung.",
      tax_einzel: "Einzelfirma: Ab 55 Jahren und wenn Sie Ihre selbstständige Tätigkeit endgültig aufgeben, wird der Gewinn aus dem Verkauf in der Schweiz oft zu einem tieferen Satz besteuert (Art. 37b DBG). Ob das bei Ihnen zutrifft, klärt Ihr Treuhänder.",
      tax_cap: "GmbH / AG: Verkaufen Sie Ihre Anteile aus dem Privatvermögen und wohnen in der Schweiz, ist der Gewinn in der Regel steuerfrei, sofern keine sogenannte indirekte Teilliquidation entsteht. Das prüft Ihr Treuhänder.",
      bg_ost: "Falls eine Bank mitfinanziert: In Ihrem Kanton ist die BG OST-SÜD zuständig (Bürgschaften bis CHF 1'000'000).",
      bg_mitte: "Falls eine Bank mitfinanziert: In Ihrem Kanton ist die BG Mitte zuständig (Bürgschaften bis CHF 1'000'000).",
      val_note: "Kein pauschaler Fantasiepreis: Ein fairer Preis richtet sich danach, was der Betrieb dauerhaft verdient, wie stark die Kunden an ihm hängen und wie stark er von Ihnen abhängt. Entscheidend ist eine tragfähige Lösung, damit der Betrieb nicht zum Liquidationswert geschlossen wird und die Arbeitsplätze bleiben.",
      upside_none: [
        "Aufbau einer klaren, seriösen Website und eines verifizierten Google-Unternehmensprofils für die Region.",
        "Sichtbarkeit für lokale Suchanfragen und KI-gestützte Suchsysteme ohne laufende Werbeabhängigkeit.",
        "Strukturierte Offert- und Terminprozesse zur Entlastung im Tagesgeschäft.",
      ],
      upside_old: [
        "Modernisierung des bestehenden Webauftritts auf mobile Standards und klare Leistungsdarstellung.",
        "Optimierung von Google Maps und regionaler Suche zur Stärkung der laufenden Auftragslage.",
        "Digitale Kunden- und Offertnachverfolgung bei vollem Erhalt der persönlichen Kundenbeziehung.",
      ],
      upside_basic: [
        "Ausbau regionaler Suchsichtbarkeit für margenstarke Kernleistungen im Kanton.",
        "Präsenz in modernen KI-Suchsystemen neben klassischer Google-Suche.",
        "Gezielte Digitalisierung von wiederkehrender Kundenbetreuung und Administration.",
      ],
      upside_active: [
        "Fortführung und Ausbau bestehender digitaler Kanäle ohne Unterbruch für laufende Kunden.",
        "Systematische Dokumentation der Abläufe für eine ruhige, planbare Einarbeitung.",
        "Langfristige Stabilisierung der regionalen Marktposition unter Erhalt Ihres Firmennamens.",
      ],
      prefilledEmail: "Ihre Rechner-Auswertung wurde übernommen. Geben Sie unten lediglich Ihre E-Mail-Adresse (oder Telefonnummer) an, damit wir Ihnen die Einschätzung vertraulich nach NDA zusenden können.",
      prefilledPhone: "Ihre Rechner-Auswertung wurde übernommen. Geben Sie unten lediglich Ihre Telefonnummer (oder E-Mail-Adresse) an, damit wir einen kurzen, vertraulichen Rückruf (15 Min.) vereinbaren können.",
      summaryPrefixEmail: "Rechner-Auswertung (gewünschter Weg: per E-Mail nach NDA)",
      summaryPrefixPhone: "Rechner-Auswertung (gewünschter Weg: kurzer Rückruf 15 Min. nach NDA)"
    },
    it: {
      short_cap: "fino alla firma",
      short_range_a: "6–12 settimane",
      short_range_b: "3–6 mesi",
      short_one_a: "Una parte del prezzo viene pagata al passaggio, il resto in 24–48 mesi con quanto produce l'attività.",
      short_one_b: "Una parte del prezzo resta presso di Lei come prestito, il resto lo finanzia una banca.",
      trackA_badge: "Passaggio diretto",
      trackA_title: "Passaggio diretto con pagamento a tappe",
      trackA_desc: "Per un'impresa di queste dimensioni, un passaggio diretto senza lunghe procedure bancarie è la via più rapida e sicura. Una parte del prezzo viene pagata al passaggio, il resto in 24–48 mesi con quanto produce l'attività, come prestito da parte Sua o in base ai risultati.",
      trackB_badge: "Passaggio con finanziamento bancario",
      trackB_title: "Passaggio con prestito del venditore e finanziamento tramite banca e fideiussione",
      trackB_desc: "Per una Sagl o SA consolidata con oltre CHF 500'000 di fatturato funziona bene una combinazione: una parte del prezzo resta presso di Lei come prestito (30–50 %), il resto lo finanzia BancaStato, una banca cantonale o Raiffeisen, con la garanzia della cooperativa di fideiussione competente.",
      timeline_fast: "ca. 6–12 settimane fino alla firma contrattuale, seguite da 3–6 mesi di affiancamento condiviso.",
      timeline_mid: "ca. 3–6 mesi inclusa la verifica con il Suo fiduciario ed eventuali pratiche bancarie o di fideiussione.",
      tax_einzel: "Ditta individuale: a partire dai 55 anni, se cessa definitivamente l'attività indipendente, in Svizzera l'utile della vendita è spesso tassato a un'aliquota ridotta (art. 37b LIFD). Se vale anche per Lei, lo chiarisce il Suo fiduciario.",
      tax_cap: "Sagl / SA: se vende le Sue quote dal patrimonio privato e risiede in Svizzera, l'utile è di regola esente da imposta, purché non si verifichi una cosiddetta liquidazione parziale indiretta. Lo verifica il Suo fiduciario.",
      bg_ost: "Se interviene una banca: nel Suo cantone è competente la BG OST-SÜD (garanzie fino a CHF 1'000'000).",
      bg_mitte: "Se interviene una banca: nel Suo cantone è competente la BG Mitte (garanzie fino a CHF 1'000'000).",
      val_note: "Nessuna valutazione generica o irrealistica: un prezzo equo dipende da quanto l'impresa guadagna in modo duraturo, dalla fedeltà della clientela e da quanto dipende dal titolare. L'obiettivo è evitare la chiusura a valore di liquidazione e salvaguardare i posti di lavoro.",
      upside_none: [
        "Creazione di un sito sobrio e professionale e di un profilo Google verificato per il territorio.",
        "Visibilità nelle ricerche locali e nei motori AI senza dipendere da pubblicità continua.",
        "Gestione ordinata di preventivi e appuntamenti per alleggerire il lavoro quotidiano.",
      ],
      upside_old: [
        "Aggiornamento del sito esistente per dispositivi mobili con presentazione chiara dei servizi.",
        "Ottimizzazione di Google Maps e della ricerca regionale per consolidare la domanda.",
        "Gestione digitale dei preventivi mantenendo intatto il rapporto personale con i clienti.",
      ],
      upside_basic: [
        "Potenziamento della visibilità locale per i servizi a maggior margine nel cantone.",
        "Presenza strutturata nelle ricerche locali tradizionali e nei sistemi AI.",
        "Digitalizzazione mirata di amministrazione e contatti ricorrenti con la clientela.",
      ],
      upside_active: [
        "Continuità e sviluppo dei canali digitali già esistenti senza interruzioni.",
        "Documentazione ordinata dei processi per un passaggio di consegne sereno.",
        "Consolidamento della reputazione locale mantenendo invariato il nome aziendale.",
      ],
      prefilledEmail: "I dati del calcolatore sono stati inseriti. Indichi qui sotto solo la Sua e-mail (o il telefono) per ricevere la valutazione in modo riservato dopo il NDA.",
      prefilledPhone: "I dati del calcolatore sono stati inseriti. Indichi qui sotto solo il Suo numero di telefono (o l'e-mail) per concordare una breve telefonata riservata di 15 minuti.",
      summaryPrefixEmail: "Riepilogo calcolatore (canale richiesto: e-mail dopo NDA)",
      summaryPrefixPhone: "Riepilogo calcolatore (canale richiesto: breve telefonata 15 min dopo NDA)"
    },
    en: {
      short_cap: "to signing",
      short_range_a: "6–12 weeks",
      short_range_b: "3–6 months",
      short_one_a: "Part of the price is paid at handover, and the rest over 24 to 48 months from what the business earns.",
      short_one_b: "Part of the price stays with you as a loan, and a bank finances the rest.",
      trackA_badge: "Direct handover",
      trackA_title: "Direct handover with payment in stages",
      trackA_desc: "For a business of this size, a direct handover without a long bank process is usually the fastest and most reliable way. Part of the price is paid at handover, and the rest over 24 to 48 months from what the business earns, as a loan from you or tied to results.",
      trackB_badge: "Handover with bank financing",
      trackB_title: "Handover with a seller loan and financing through a bank and guarantee",
      trackB_desc: "For an established GmbH or AG above CHF 500,000 in revenue, a combination works well: part of the price stays with you as a loan (30–50%), and a cantonal bank or Raiffeisen finances the rest, backed by the regional guarantee cooperative.",
      timeline_fast: "approx. 6–12 weeks to signing, followed by 3–6 months of guided transition.",
      timeline_mid: "approx. 3–6 months including joint review with your Treuhänder and bank/guarantee underwriting.",
      tax_einzel: "Sole proprietorship: from age 55, if you permanently give up self-employment, the gain on the sale is often taxed at a lower rate in Switzerland (Art. 37b DBG). Your Treuhänder can tell you whether this applies to you.",
      tax_cap: "GmbH / AG: if you sell your shares from your private assets and live in Switzerland, the gain is generally tax-free, as long as no so-called indirect partial liquidation arises. Your Treuhänder checks this.",
      bg_ost: "If a bank helps finance the deal: BG OST-SÜD is responsible in your canton (guarantees up to CHF 1,000,000).",
      bg_mitte: "If a bank helps finance the deal: BG Mitte is responsible in your canton (guarantees up to CHF 1,000,000).",
      val_note: "No inflated headline price: a fair price reflects what the business earns over time, how loyal its customers are, and how much it depends on you. The aim is a handover that holds up, so the business is not closed at liquidation value and jobs are kept.",
      upside_none: [
        "Build a calm, credible website and verified regional Google Business Profile.",
        "Improve local search and AI-search visibility without ad dependence.",
        "Introduce clear quote and scheduling workflows to reduce admin load.",
      ],
      upside_old: [
        "Modernize the existing website for mobile visitors and clearer service pages.",
        "Strengthen Google Maps and local search visibility across the canton.",
        "Streamline customer follow-up while preserving personal local relationships.",
      ],
      upside_basic: [
        "Expand regional search coverage for higher-margin core services.",
        "Ensure structured visibility across both local Google Search and AI search.",
        "Digitize routine admin and recurring service reminders carefully.",
      ],
      upside_active: [
        "Maintain and build on existing digital demand without disrupting clients.",
        "Document key workflows for a calm, predictable 3–6 month handover.",
        "Protect the company name, local reputation, and existing advisor relationships.",
      ],
      prefilledEmail: "Your calculator summary has been pre-filled below. Just enter your email (or phone) to receive this assessment confidentially after an NDA.",
      prefilledPhone: "Your calculator summary has been pre-filled below. Just enter your phone number (or email) so we can arrange a brief 15-minute confidential call.",
      summaryPrefixEmail: "Calculator summary (preferred contact: email after NDA)",
      summaryPrefixPhone: "Calculator summary (preferred contact: 15-min callback after NDA)"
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
