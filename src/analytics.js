(() => {
  const viewId = crypto.getRandomValues(new Uint32Array(4)).join("-");
  const sections = document.querySelectorAll("main > section[aria-labelledby]");
  const viewedSections = new Set();
  let visibleSince = null;
  let visibleMs = 0;
  let maxScrollPct = 0;

  /**
   * Request the pixel without delaying navigation or sending credentials.
   * @param {string} event The event name in the access log.
   * @param {URLSearchParams | Record<string, string>} [fields] Event-specific values.
   */
  function send(event, fields) {
    const params = new URLSearchParams(fields);
    params.set("event", event);
    params.set("path", location.pathname);
    params.set("view_id", viewId);
    fetch(`/t.gif?${params}`, {
      method: "GET",
      keepalive: true,
      credentials: "omit",
      cache: "no-store",
      referrerPolicy: "no-referrer",
    }).catch(() => {});
  }

  /** Record the deepest visible point and the sections intersecting the viewport. */
  function sampleViewport() {
    if (visibleSince === null) return;
    const height = window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;
    if (!height || !pageHeight) return;
    const depth = Math.floor(100 * (window.scrollY + height) / pageHeight);
    maxScrollPct = Math.max(maxScrollPct, Math.min(100, depth));
    for (const section of sections) {
      const bounds = section.getBoundingClientRect();
      if (bounds.top < height && bounds.bottom > 0) {
        viewedSections.add(section.getAttribute("aria-labelledby"));
      }
    }
  }

  /** Start a foreground interval on arrival, tab activation, or history restoration. */
  function resume() {
    if (document.visibilityState !== "visible" || visibleSince !== null) return;
    visibleSince = performance.now();
    sampleViewport();
  }

  /** Close the current foreground interval once, even when both hide events fire. */
  function reportEngagement() {
    if (visibleSince === null) return;
    visibleMs += performance.now() - visibleSince;
    sampleViewport();
    visibleSince = null;
    send("engagement", {
      visible_ms: String(Math.round(visibleMs)),
      max_scroll_pct: String(maxScrollPct),
      sections: [...viewedSections].join(","),
    });
  }

  /**
   * Record external web destinations and email activations without changing the click.
   * @param {MouseEvent} event The primary click or auxiliary button event.
   */
  function recordOutbound(event) {
    if (event.button !== (event.type === "click" ? 0 : 1)) return;
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    if (link.protocol === "mailto:") {
      send("outbound", { target: "mailto:" });
    } else if (["http:", "https:"].includes(link.protocol) && link.origin !== location.origin) {
      send("outbound", { target: link.origin + link.pathname });
    }
  }

  const view = new URLSearchParams({
    referrer: document.referrer,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    screen: `${screen.width}x${screen.height}`,
    lang: navigator.language,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    scheme: matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
  });
  for (const [name, value] of new URLSearchParams(location.search)) {
    if (name.startsWith("utm_")) view.append(name, value);
  }

  resume();
  send("view", view);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) reportEngagement();
    else resume();
  });
  window.addEventListener("pagehide", reportEngagement);
  window.addEventListener("pageshow", resume);
  window.addEventListener("scroll", sampleViewport, { passive: true });
  window.addEventListener("resize", sampleViewport);
  document.addEventListener("click", recordOutbound);
  document.addEventListener("auxclick", recordOutbound);
  window.addEventListener("beforeprint", () => send("print"));
})();
