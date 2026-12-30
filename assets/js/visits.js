(() => {
  "use strict";
  if (location.origin !== "https://zhentan-ai.github.io") return;

  const endpoint = document.currentScript.dataset.endpoint;
  const map = document.getElementById("visitor-map");
  const browserKey = "zt-browser";
  const optOutKey = "zt-no-visits";
  const options = { credentials: "omit", referrerPolicy: "no-referrer" };
  const privacySignal = navigator.globalPrivacyControl || navigator.doNotTrack === "1";

  function browserId() {
    if (localStorage.getItem(optOutKey) || privacySignal) return null;
    let id = localStorage.getItem(browserKey);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(browserKey, id);
    }
    return id;
  }

  async function countVisit() {
    // Serialize first visits from simultaneous tabs when Web Locks is available.
    const id = navigator.locks ? await navigator.locks.request(browserKey, browserId) : browserId();
    if (!id) return;
    let zone = "";
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch {}
    await fetch(endpoint + "/api/visit", {
      ...options, method: "POST", body: zone ? id + "|" + zone : id, keepalive: true
    });
  }

  function setupPrivacy() {
    const button = document.getElementById("visit-preference");
    if (!button) return;
    function update() {
      button.disabled = Boolean(privacySignal);
      button.textContent = privacySignal ? "Counting disabled by your browser" :
        localStorage.getItem(optOutKey) ? "Allow counting in this browser" : "Stop counting this browser";
      button.hidden = false;
    }
    button.addEventListener("click", () => {
      if (localStorage.getItem(optOutKey)) localStorage.removeItem(optOutKey);
      else {
        localStorage.setItem(optOutKey, "1");
        localStorage.removeItem(browserKey);
      }
      update();
    });
    update();
  }

  async function showMap() {
    const response = await fetch(endpoint + "/api/map", options);
    if (!response.ok) return;
    const groups = await response.json();
    if (!Array.isArray(groups) || groups.length === 0) return;

    // Public-domain Natural Earth country boundaries (1:50m, v5.1.2).
    // The geographic asset is never requested before the server threshold.
    const shapes = await fetch("/assets/data/visitor-countries.json");
    if (!shapes.ok) return;
    const regions = await shapes.json();
    const names = new Intl.DisplayNames(["en"], {type: "region"});
    const ranges = ["", "3–9", "10–24", "25+"];
    const bands = new Map(groups.filter(g => /^[A-Z]{2}$/.test(g.country) && [1,2,3].includes(g.band))
      .map(g => [g.country, g.band]));
    if (!bands.size) return;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 1000 430");
    svg.setAttribute("aria-hidden", "true");
    for (const [code, d] of Object.entries(regions)) {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      if (bands.has(code)) {
        const band = bands.get(code);
        path.dataset.band = band;
        const title = document.createElementNS(ns, "title");
        title.textContent = names.of(code) + " · " + ranges[band] + " browsers";
        path.append(title);
      }
      svg.append(path);
    }
    map.querySelector(".zt-world").append(svg);
    for (const band of [3,2,1]) {
      const countries = [...bands].filter(pair => pair[1] === band).map(pair => names.of(pair[0])).sort();
      if (!countries.length) continue;
      const item = document.createElement("li");
      item.textContent = ranges[band] + " browsers · " + countries.join(", ");
      map.querySelector("ul").append(item);
    }
    map.hidden = false;
  }

  function start() {
    if (document.visibilityState !== "visible" || document.prerendering) return;
    document.removeEventListener("visibilitychange", start);
    document.removeEventListener("prerenderingchange", start);
    // Analytics failures must never interfere with the academic site.
    countVisit().catch(() => {}).then(() => {
      if (map) showMap().catch(() => {});
    });
  }

  try { setupPrivacy(); } catch { /* No storage means no tracking. */ }
  document.addEventListener("visibilitychange", start);
  document.addEventListener("prerenderingchange", start);
  start();
})();
