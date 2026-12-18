// netlify/functions/rank-check-core.mjs
var LEGAL = /* @__PURE__ */ new Set(["ltd", "limited", "plc", "llp", "co", "company", "the"]);
var GENERIC = /* @__PURE__ */ new Set(["services", "service", "and", "for", "your"]);
var TRADES = /* @__PURE__ */ new Set([
  "plumber",
  "plumbers",
  "plumbing",
  "heating",
  "boiler",
  "boilers",
  "engineer",
  "engineers",
  "electrician",
  "electricians",
  "electrical",
  "electric",
  "roofer",
  "roofers",
  "roofing",
  "drainage",
  "drain",
  "drains",
  "damp",
  "proofing",
  "landscaper",
  "landscapers",
  "landscaping",
  "builder",
  "builders",
  "building",
  "painter",
  "painters",
  "decorator",
  "decorators",
  "carpenter",
  "carpenters",
  "plasterer",
  "plasterers",
  "locksmith",
  "locksmiths"
]);
var DROP = /* @__PURE__ */ new Set([...LEGAL, ...GENERIC, ...TRADES]);
var SESSION_LIMIT = 8;
var IP_LIMIT = 12;
var WINDOW_MS = 10 * 60 * 1e3;
var buckets = /* @__PURE__ */ new Map();
function resetRateLimits() {
  buckets.clear();
}
function allow(key, now, limit) {
  const fresh = (buckets.get(key) || []).filter((time) => now - time < WINDOW_MS);
  if (fresh.length >= limit) {
    buckets.set(key, fresh);
    const retryAfter = Math.max(1, Math.ceil((WINDOW_MS - (now - fresh[0])) / 1e3));
    return { ok: false, retryAfter };
  }
  fresh.push(now);
  buckets.set(key, fresh);
  return { ok: true, retryAfter: 0 };
}
function consumeRateLimit(ip, session, now = Date.now()) {
  const ipKey = `ip:${String(ip || "unknown").slice(0, 80)}`;
  const ipHit = allow(ipKey, now, IP_LIMIT);
  if (!ipHit.ok) return ipHit;
  const sessionKey = `ses:${String(session || "none").slice(0, 80)}`;
  return allow(sessionKey, now, SESSION_LIMIT);
}
function normaliseName(value) {
  return String(value || "").normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}
function containsPhrase(haystack, phrase) {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^| )${escaped}(?: |$)`).test(haystack);
}
function namesMatch(business, candidate) {
  const left = normaliseName(business).split(" ").filter((word) => word && !LEGAL.has(word));
  const right = normaliseName(candidate).split(" ").filter((word) => word && !LEGAL.has(word));
  if (!left.length || !right.length) return false;
  const phrase = left.join(" ");
  const haystack = right.join(" ");
  if (phrase.length < 2) return false;
  if (phrase === haystack) return true;
  if (left.length === 1 && left[0].length < 8) {
    const stripped = right.filter((word) => !DROP.has(word));
    return stripped.length === 1 && stripped[0] === left[0];
  }
  return containsPhrase(haystack, phrase);
}
function squash(value, max) {
  return String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/[\u2010-\u2015]/g, "-").replace(/\s+/g, " ").trim().slice(0, max);
}
function cleanLabel(value, max) {
  const text = squash(value, max);
  if (!text) return "";
  if (!/^[\p{L}\p{N}][\p{L}\p{N}&.'/,() -]*$/u.test(text)) return "";
  return text;
}
function tidyTown(value) {
  return cleanLabel(String(value || "").replace(/,?\s*(united kingdom|uk)$/i, ""), 60);
}
function cleanEmail(value) {
  const email = squash(value, 120).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "";
  return email;
}
function cleanPhone(value) {
  const phone = squash(value, 30);
  if (!phone) return "";
  if (!/^[0-9+().\s-]{6,30}$/.test(phone)) return "";
  return phone;
}
function cleanWebsite(value) {
  const site = squash(value, 200);
  if (!site) return "";
  if (!/^(https?:\/\/)?[a-z0-9.-]+\.[a-z]{2,}([/?#]\S*)?$/i.test(site)) return "";
  return site;
}
function validateRankInput(body) {
  const fields = {};
  const businessName = cleanLabel(body?.businessName, 120);
  const town = tidyTown(body?.town);
  const trade = cleanLabel(body?.trade, 60);
  const email = cleanEmail(body?.email);
  const phone = body?.phone ? cleanPhone(body.phone) : "";
  const website = body?.website ? cleanWebsite(body.website) : "";
  if (!businessName || businessName.length < 2) fields.businessName = "Enter the business name.";
  if (!trade || trade.length < 2) fields.trade = "Choose a trade, or type one.";
  if (!town || town.length < 2) fields.town = "Enter a UK town or city.";
  if (!email) fields.email = "Enter a real email so we can show the check.";
  if (body?.phone && !phone) fields.phone = "Check the phone number, or leave it blank.";
  if (body?.website && !website) fields.website = "Check the website, or leave it blank.";
  const preview = body?.previewOutcome === "top3" ? "top3" : "outside";
  return {
    ok: Object.keys(fields).length === 0,
    fields,
    value: { businessName, town, trade, email, phone, website, preview }
  };
}
function readRankEnv(env = {}) {
  const get = (name) => String(env[name] || "").trim();
  return {
    serper: get("SERPER_API_KEY"),
    dfsLogin: get("DATAFORSEO_LOGIN"),
    dfsPassword: get("DATAFORSEO_PASSWORD"),
    openai: get("OPENAI_API_KEY"),
    model: get("OPENAI_MODEL") || "gpt-4o-mini"
  };
}
function missingKeyLabels(env) {
  const keys = readRankEnv(env);
  const missing = [];
  const mapsReady = Boolean(keys.serper) || Boolean(keys.dfsLogin && keys.dfsPassword);
  if (!mapsReady) missing.push("SERPER_API_KEY, or both DATAFORSEO_LOGIN and DATAFORSEO_PASSWORD");
  if (!keys.openai) missing.push("OPENAI_API_KEY");
  return missing;
}
function buildQuery(trade, town) {
  return `${trade} in ${town}, UK`;
}
function sampleMaps(input, variant) {
  const others = [
    { position: 1, name: "Example North Works", address: "Sample address", yours: false },
    { position: 2, name: "Example High Street Works", address: "Sample address", yours: false },
    { position: 3, name: "Example Riverside Works", address: "Sample address", yours: false }
  ];
  if (variant === "top3") {
    return {
      example: true,
      status: "ok",
      rank: 2,
      inTop20: true,
      placesFromTop3: 0,
      packFound: true,
      top3: [
        others[0],
        { position: 2, name: input.businessName, address: "Sample position for your business", yours: true },
        { ...others[1], position: 3 }
      ]
    };
  }
  return {
    example: true,
    status: "ok",
    rank: 7,
    inTop20: true,
    placesFromTop3: 4,
    packFound: true,
    top3: others
  };
}
function sampleAi() {
  return {
    example: true,
    status: "ok",
    mentioned: false,
    uncertain: false,
    names: ["Example North Works", "Example High Street Works", "Example Riverside Works"]
  };
}
function failedCard(message) {
  return { example: false, status: "failed", message };
}
function rankOnMaps(places, businessName) {
  const top = (places || []).slice(0, 20);
  const top3 = top.slice(0, 3).map((place, index) => ({
    position: Number(place.position) || index + 1,
    name: place.name,
    address: place.address || "",
    yours: namesMatch(businessName, place.name)
  }));
  const hitIndex = top.findIndex((place) => namesMatch(businessName, place.name));
  if (hitIndex < 0) {
    return { example: false, status: "ok", rank: null, inTop20: false, placesFromTop3: null, packFound: top.length > 0, top3 };
  }
  const rank = Number(top[hitIndex].position) || hitIndex + 1;
  return {
    example: false,
    status: "ok",
    rank,
    inTop20: true,
    placesFromTop3: rank > 3 ? rank - 3 : 0,
    packFound: true,
    top3
  };
}
function readAiMention(text, businessName) {
  const raw = String(text || "").trim();
  const uncertain = /do not know|don't know|do not have|cannot name|can't name|not confident|no specific/i.test(raw);
  const names = raw.split(/\n+/).map((line) => line.replace(/^[\s*\d.)\-•]+/, "").trim()).filter((line) => line.length >= 3 && line.length <= 80).slice(0, 5);
  return {
    example: false,
    status: "ok",
    mentioned: namesMatch(businessName, raw),
    uncertain,
    names
  };
}
async function serperPlaces(query, apiKey, fetchImpl) {
  const response = await fetchImpl("https://google.serper.dev/maps", {
    method: "POST",
    headers: { "X-API-KEY": apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({ q: query, gl: "gb", hl: "en" }),
    signal: AbortSignal.timeout(15e3)
  });
  if (!response.ok) throw new Error("maps_http");
  const data = await response.json();
  const rows = Array.isArray(data.places) ? data.places : Array.isArray(data.local_results) ? data.local_results : [];
  return rows.slice(0, 20).map((place, index) => ({
    position: Number(place.position) || index + 1,
    name: squash(place.title || place.name, 160),
    address: squash(place.address, 180)
  })).filter((place) => place.name);
}
async function dataForSeoPlaces(query, login, password, fetchImpl) {
  const token = Buffer.from(`${login}:${password}`).toString("base64");
  const response = await fetchImpl("https://api.dataforseo.com/v3/serp/google/maps/live/advanced", {
    method: "POST",
    headers: { Authorization: `Basic ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify([{
      keyword: query,
      location_name: "United Kingdom",
      language_code: "en",
      depth: 20
    }]),
    signal: AbortSignal.timeout(2e4)
  });
  if (!response.ok) throw new Error("maps_http");
  const data = await response.json();
  const task = data.tasks && data.tasks[0];
  if (!task || task.status_code && task.status_code >= 4e4) throw new Error("maps_task");
  const items = task.result && task.result[0] && task.result[0].items || [];
  return items.filter((item) => item && (item.type === "maps_search" || item.title)).slice(0, 20).map((item, index) => ({
    position: Number(item.rank_absolute || item.rank_group) || index + 1,
    name: squash(item.title, 160),
    address: squash(item.address, 180)
  })).filter((place) => place.name);
}
async function openAiText(trade, town, apiKey, model, fetchImpl) {
  const response = await fetchImpl("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: model || "gpt-4o-mini",
      temperature: 0,
      messages: [
        {
          role: "system",
          content: "You name real local service businesses in a UK town. If you are not confident, say you do not know and do not invent names. Reply with a short list, one business per line, or one line that says you do not know."
        },
        {
          role: "user",
          content: `Who are the top recommended ${trade} businesses in ${town}, UK?`
        }
      ]
    }),
    signal: AbortSignal.timeout(2e4)
  });
  if (!response.ok) throw new Error("ai_http");
  const data = await response.json();
  const text = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  return String(text || "");
}
function outcomeFor(maps) {
  if (!maps || maps.status !== "ok") return "unknown";
  if (maps.example) return maps.rank && maps.rank <= 3 ? "top3" : "outside";
  if (maps.rank && maps.rank <= 3) return "top3";
  return "outside";
}
async function handleRankCheck({ method, raw, env, ip, session, fetchImpl, now }) {
  if (method !== "POST") {
    return { status: 405, body: { ok: false, error: "method", message: "Use the check form on this page." } };
  }
  const text = String(raw || "");
  if (text.length > 2e4) {
    return { status: 400, body: { ok: false, error: "invalid", message: "That check is too long. Shorten it and try again." } };
  }
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    return { status: 400, body: { ok: false, error: "invalid", message: "The check form could not be read. Try again." } };
  }
  const rate = consumeRateLimit(ip, session, now || Date.now());
  if (!rate.ok) {
    return {
      status: 429,
      body: {
        ok: false,
        error: "rate",
        retryAfter: rate.retryAfter,
        message: "Too many checks from this connection. Wait a few minutes and try again."
      }
    };
  }
  const parsed = validateRankInput(json && typeof json === "object" ? json : {});
  if (!parsed.ok) {
    return {
      status: 400,
      body: { ok: false, error: "invalid", message: "Check the highlighted fields and try again.", fields: parsed.fields }
    };
  }
  const input = parsed.value;
  const keys = readRankEnv(env);
  const missing = missingKeyLabels(env);
  const mapsReady = Boolean(keys.serper) || Boolean(keys.dfsLogin && keys.dfsPassword);
  const aiReady = Boolean(keys.openai);
  const query = buildQuery(input.trade, input.town);
  const variant = input.preview;
  const stories = {
    outside: { maps: sampleMaps(input, "outside"), ai: sampleAi() },
    top3: { maps: sampleMaps(input, "top3"), ai: sampleAi() }
  };
  const caller = fetchImpl || fetch;
  let maps;
  if (!mapsReady) maps = stories[variant].maps;
  else {
    try {
      const places = keys.serper ? await serperPlaces(query, keys.serper, caller) : await dataForSeoPlaces(query, keys.dfsLogin, keys.dfsPassword, caller);
      maps = rankOnMaps(places, input.businessName);
    } catch {
      maps = failedCard("The Google Maps lookup did not finish. This card is not a rank.");
    }
  }
  let ai;
  if (!aiReady) ai = stories[variant].ai;
  else {
    try {
      const answer = await openAiText(input.trade, input.town, keys.openai, keys.model, caller);
      ai = readAiMention(answer, input.businessName);
    } catch {
      ai = failedCard("The AI search lookup did not finish. This card is not a result.");
    }
  }
  const mode = missing.length === 0 ? "live" : "sample";
  return {
    status: 200,
    body: {
      ok: true,
      mode,
      example: mode !== "live",
      missingKeys: missing,
      query,
      businessName: input.businessName,
      trade: input.trade,
      town: input.town,
      maps,
      ai,
      outcome: outcomeFor(maps),
      exampleStories: mode === "live" ? null : stories,
      notice: mode === "live" ? "" : "Example / Sample Preview. This is not a live check. The live Google Maps and AI search lookup is not connected yet, so the cards below show example layouts only."
    }
  };
}
export {
  buildQuery,
  consumeRateLimit,
  handleRankCheck,
  missingKeyLabels,
  namesMatch,
  normaliseName,
  rankOnMaps,
  readAiMention,
  readRankEnv,
  resetRateLimits,
  validateRankInput
};
