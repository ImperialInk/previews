import { handleRankCheck } from "./preview-rank-core.js";
const orig = window.fetch.bind(window);
window.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input.url;
  if (url && url.split("?")[0].endsWith("/api/rank-check")) {
    const h = new Headers((init && init.headers) || {});
    const r = await handleRankCheck({ method: (init && init.method) || "GET", raw: (init && init.body) || "", env: {}, ip: "preview", session: h.get("x-aa-session") || "" });
    return new Response(JSON.stringify(r.body), { status: r.status, headers: { "content-type": "application/json" } });
  }
  return orig(input, init);
};
