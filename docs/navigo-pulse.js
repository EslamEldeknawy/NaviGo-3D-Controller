(function () {
  const STATS_WORKER_URL = "https://navigo-stats.sallosallo.workers.dev/hit";

  function sendHit(eventName) {
    if (!eventName) return;
    try {
      const payload = JSON.stringify({ event: eventName });
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon(STATS_WORKER_URL, blob);
      } else {
        fetch(STATS_WORKER_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true
        }).catch(() => {});
      }
    } catch (_) {}
  }

  // Track page view once per load
  const path = window.location.pathname.toLowerCase();
  if (path.includes("certificate")) {
    sendHit("view_cert");
  } else if (path.includes("manual")) {
    if (window.self === window.top) sendHit("view_manual");
  } else {
    sendHit("view_home");
  }

  // Track clicks on download buttons, manual, community links, and sponsors
  document.addEventListener("click", function (e) {
    const el = e.target.closest("a, button");
    if (!el) return;

    const id = el.id || "";
    const href = (el.getAttribute("href") || "").toLowerCase();

    if (id === "winBtn") return sendHit("dl_win_exe");
    if (id === "linuxBtn") return sendHit("dl_linux_appimage");
    if (id === "linuxTarLink") return sendHit("dl_linux_targz");
    if (id === "macBtn") return sendHit("dl_mac_dmg");
    if (id === "fwBtn") return sendHit("dl_fw_uf2");

    if (href.includes("navigo_3d_manual.html")) return sendHit("click_manual_fullscreen");
    if (href.includes("sm0foqflikc")) return sendHit("click_yt_assembly");
    if (href.includes("hruujdkjkqe")) return sendHit("click_yt_demo");
    if (href.includes("instructables.com")) return sendHit("click_instructables");
    if (href.includes("discord.gg")) return sendHit("click_discord");
    if (href.includes("hackaday.io")) return sendHit("click_hackaday");
    if (href.includes("tally.so")) return sendHit("click_kit_waitlist");
    if (href.includes("github.com/sponsors")) return sendHit("click_sponsor");
    if (href.includes("github.com/eslameldeknawy/navigo-3d-controller")) return sendHit("click_github_repo");
  }, true);
})();