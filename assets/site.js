/* Sudan Response Data Lab: builds the stat tiles, charts and tables
   from window.SRDL_DATA (data/data.js).
   Charts are plain SVG with no outside libraries, so the site works
   offline and on any free host. */

(function () {
  const D = window.SRDL_DATA;
  if (!D) return;

  const NS = "http://www.w3.org/2000/svg";
  const fmt = (n) => n.toLocaleString("en-US");
  const short = (n) => n >= 1e6 ? (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1) + "M" : n >= 1e3 ? Math.round(n / 1e3) + "k" : String(n);
  const $ = (id) => document.getElementById(id);

  function el(tag, attrs, parent) {
    const node = document.createElementNS(NS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }

  // Round only the top end of a bar (4px), keep the baseline end square.
  function barPath(x, y, w, h, r, horizontal) {
    r = Math.min(r, horizontal ? h / 2 : w / 2, horizontal ? w : h);
    if (h <= 0 || w <= 0) return "";
    if (horizontal) {
      return `M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x}Z`;
    }
    return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
  }

  function niceMax(v) {
    const p = Math.pow(10, Math.floor(Math.log10(v)));
    for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= v) return m * p;
    return 10 * p;
  }

  // Shared tooltip
  const tip = document.createElement("div");
  tip.className = "tooltip";
  // Hover tooltip only. The data table below each chart gives the same numbers to screen readers.
  tip.setAttribute("aria-hidden", "true");
  document.body.appendChild(tip);
  function showTip(evt, html) {
    tip.innerHTML = html;
    tip.style.display = "block";
    const pad = 14, w = tip.offsetWidth, h = tip.offsetHeight;
    let x = evt.clientX + pad, y = evt.clientY - h - pad;
    if (x + w > window.innerWidth - 8) x = evt.clientX - w - pad;
    if (y < 8) y = evt.clientY + pad;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
  }
  const hideTip = () => (tip.style.display = "none");

  function legend(host, items) {
    const box = document.createElement("div");
    box.className = "legend";
    box.innerHTML = items.map(([label, color]) =>
      `<span><i style="background:var(${color})"></i>${label}</span>`).join("");
    host.before(box);
  }

  // ---------- Stat tiles ----------
  document.querySelectorAll("[data-updated]").forEach((n) => (n.textContent = D.updated));
  const stats = $("stats");
  if (stats) {
    stats.innerHTML = D.key_figures.map((f) => `
      <div class="stat">
        <div class="num">${f.display}</div>
        <div class="label">${f.label}</div>
        <div class="src">${f.as_of} · <a href="${f.source_url}" target="_blank" rel="noopener">${f.source_name}</a></div>
      </div>`).join("");
  }

  // ---------- Chart 1: stacked bars by year ----------
  function stackedBars(host, rows, series) {
    host.innerHTML = "";
    const W = host.clientWidth || 800, H = host.clientHeight || 360;
    const m = { t: 12, r: 8, b: 30, l: 48 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const totals = rows.map((r) => series.reduce((a, s) => a + r[s.key], 0));
    const max = niceMax(Math.max(...totals));
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H }, host);
    const g = el("g", { transform: `translate(${m.l},${m.t})` }, svg);

    for (let i = 0; i <= 4; i++) {
      const v = (max / 4) * i, y = ih - (v / max) * ih;
      el("line", { x1: 0, x2: iw, y1: y, y2: y, class: "gridline" }, g);
      el("text", { x: -10, y: y + 4, "text-anchor": "end", class: "axis" }, g).textContent = short(v);
    }

    const band = iw / rows.length, bw = Math.min(44, band * 0.62);
    rows.forEach((r, i) => {
      const x = i * band + (band - bw) / 2;
      let base = ih;
      const col = el("g", { class: "col" }, g);
      series.forEach((s, j) => {
        const h = (r[s.key] / max) * ih;
        const top = j === series.length - 1;
        const y = base - h;
        const gap = j > 0 ? 2 : 0; // 2px surface gap between stacked segments
        if (top) el("path", { d: barPath(x, y, bw, Math.max(0, h - gap), 4, false), fill: `var(${s.color})` }, col);
        else el("rect", { x, y, width: bw, height: Math.max(0, h - gap), fill: `var(${s.color})` }, col);
        base = y;
      });
      el("text", { x: x + bw / 2, y: ih + 20, "text-anchor": "middle", class: "axis" }, g).textContent = r.year;
      // Hit target wider than the bar
      const hit = el("rect", { x: i * band, y: 0, width: band, height: ih, class: "hit" }, g);
      hit.addEventListener("mousemove", (e) => {
        col.classList.add("on");
        showTip(e, `<strong>${r.year}</strong>` + series.slice().reverse().map((s) =>
          `<div><i style="background:var(${s.color})"></i>${s.label}<b>${fmt(r[s.key])}</b></div>`).join("") +
          `<div class="tip-total">Total<b>${fmt(totals[i])}</b></div>`);
      });
      hit.addEventListener("mouseleave", () => { col.classList.remove("on"); hideTip(); });
    });
    el("line", { x1: 0, x2: iw, y1: ih, y2: ih, class: "baseline" }, g);
  }

  // ---------- Chart 2: horizontal bars ----------
  function hBars(host, rows, color) {
    host.innerHTML = "";
    const W = host.clientWidth || 800;
    const rowH = 32, m = { t: 8, r: 64, b: 8, l: Math.min(190, W * 0.38) };
    const H = m.t + m.b + rows.length * rowH;
    host.style.height = H + "px";
    const iw = W - m.l - m.r;
    const max = niceMax(Math.max(...rows.map((r) => r.total)));
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H }, host);
    const g = el("g", { transform: `translate(${m.l},${m.t})` }, svg);
    rows.forEach((r, i) => {
      const y = i * rowH + 7, bh = rowH - 14, w = (r.total / max) * iw;
      el("text", { x: -12, y: y + bh / 2 + 5, "text-anchor": "end", class: "bar-label" }, g).textContent = r.country;
      const bar = el("path", { d: barPath(0, y, Math.max(w, 2), bh, 4, true), fill: `var(${color})` }, g);
      if (i < 5) el("text", { x: w + 8, y: y + bh / 2 + 5, class: "value" }, g).textContent = short(r.total);
      const hit = el("rect", { x: -m.l, y: i * rowH, width: W, height: rowH, class: "hit" }, g);
      hit.addEventListener("mousemove", (e) => {
        bar.classList.add("on");
        showTip(e, `<strong>${r.country}</strong>
          <div>Refugees<b>${fmt(r.refugees)}</b></div>
          <div>Asylum seekers<b>${fmt(r.asylum_seekers)}</b></div>
          <div class="tip-total">Total<b>${fmt(r.total)}</b></div>`);
      });
      hit.addEventListener("mouseleave", () => { bar.classList.remove("on"); hideTip(); });
    });
    el("line", { x1: 0, x2: 0, y1: 0, y2: H - m.t - m.b, class: "baseline" }, g);
  }

  const s = D.displacement_by_year;
  const series = [
    { label: "Displaced inside Sudan", key: "idps", color: "--series-1" },
    { label: "Refugees in other countries", key: "refugees", color: "--series-2" },
    { label: "Asylum seekers in other countries", key: "asylum_seekers", color: "--series-3" },
  ];
  const c1 = $("chart-displacement");
  if (c1) {
    legend(c1, series.map((x) => [x.label, x.color]));
    $("table-displacement").innerHTML =
      "<caption>People displaced from Sudan, by year</caption>" +
      '<thead><tr><th scope="col">Year</th><th scope="col">Displaced inside Sudan</th><th scope="col">Refugees</th><th scope="col">Asylum seekers</th><th scope="col">Total</th></tr></thead><tbody>' +
      s.map((r) => `<tr><th scope="row">${r.year}</th><td>${fmt(r.idps)}</td><td>${fmt(r.refugees)}</td><td>${fmt(r.asylum_seekers)}</td><td>${fmt(r.idps + r.refugees + r.asylum_seekers)}</td></tr>`).join("") + "</tbody>";
  }

  const h = D.hosts_latest;
  const c2 = $("chart-hosts");
  if (c2) {
    $("hosts-year").textContent = h[0].year;
    $("table-hosts").innerHTML =
      `<caption>Refugees and asylum seekers from Sudan, by host country, end of ${h[0].year}</caption>` +
      '<thead><tr><th scope="col">Country</th><th scope="col">Refugees</th><th scope="col">Asylum seekers</th><th scope="col">Total</th></tr></thead><tbody>' +
      h.map((r) => `<tr><th scope="row">${r.country}</th><td>${fmt(r.refugees)}</td><td>${fmt(r.asylum_seekers)}</td><td>${fmt(r.total)}</td></tr>`).join("") + "</tbody>";
  }

  function draw() {
    if (c1) stackedBars(c1, s, series);
    if (c2) hBars(c2, h, "--series-1");
  }
  draw();
  let t;
  window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(draw, 150); });
})();
