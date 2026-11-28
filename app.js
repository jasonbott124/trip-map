(() => {
  document.getElementById("site-title").textContent = SITE.title;
  document.getElementById("site-subtitle").textContent = SITE.subtitle;
  document.title = SITE.title;

  // ---------- Map ----------
  const US_BOUNDS = L.latLngBounds([24.4, -125], [49.5, -66.9]);
  const map = L.map("map", { zoomSnap: 0.5, worldCopyJump: true }).fitBounds(US_BOUNDS);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(map);

  const LINE_STYLES = {
    road:   { weight: 4, opacity: 0.9 },
    flight: { weight: 2.5, opacity: 0.85, dashArray: "8 8" },
    hike:   { weight: 3, opacity: 0.9, dashArray: "2 7", lineCap: "round" },
    train:  { weight: 3.5, opacity: 0.9, dashArray: "14 6" },
    boat:   { weight: 3, opacity: 0.85, dashArray: "4 10" },
  };

  const fmtDate = (d) => d
    ? new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "";
  const fmtShort = (d) => d
    ? new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "";

  // Curved arc for flights (simple quadratic bezier)
  function arc(a, b, n = 40) {
    const [lat1, lng1] = a, [lat2, lng2] = b;
    const mx = (lat1 + lat2) / 2, my = (lng1 + lng2) / 2;
    const dx = lat2 - lat1, dy = lng2 - lng1;
    const cx = mx - dy * 0.18, cy = my + dx * 0.18; // offset control point
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      pts.push([
        (1 - t) ** 2 * lat1 + 2 * (1 - t) * t * cx + t ** 2 * lat2,
        (1 - t) ** 2 * lng1 + 2 * (1 - t) * t * cy + t ** 2 * lng2,
      ]);
    }
    return pts;
  }

  // Real road geometry from OSRM (falls back to straight line if unavailable)
  async function roadRoute(a, b) {
    const key = `route:${a}|${b}`;
    try { const c = localStorage.getItem(key); if (c) return JSON.parse(c); } catch (_) {}
    const url = `https://router.project-osrm.org/route/v1/driving/${a[1]},${a[0]};${b[1]},${b[0]}?overview=simplified&geometries=geojson`;
    const r = await fetch(url);
    if (!r.ok) throw new Error("route failed");
    const j = await r.json();
    const pts = j.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng]);
    try { localStorage.setItem(key, JSON.stringify(pts)); } catch (_) {}
    return pts;
  }

  // ---------- Lightbox ----------
  const lb = { el: document.getElementById("lightbox"), img: document.getElementById("lb-img"),
               cap: document.getElementById("lb-cap"), list: [], i: 0 };
  function openLB(list, i) { lb.list = list; lb.i = i; showLB(); lb.el.hidden = false; }
  const lbVid = document.createElement("video");
  lbVid.id = "lb-vid"; lbVid.controls = true; lbVid.playsInline = true;
  lb.img.after(lbVid);
  function showLB() {
    const p = lb.list[lb.i];
    lbVid.pause();
    if (p.video) { lb.img.hidden = true; lbVid.hidden = false; lbVid.src = p.src; lbVid.play().catch(() => {}); }
    else { lbVid.hidden = true; lbVid.removeAttribute("src"); lb.img.hidden = false; lb.img.src = p.src; }
    lb.cap.textContent = p.caption || "";
  }
  const closeLB = () => { lb.el.hidden = true; lbVid.pause(); };
  function stepLB(d) { lb.i = (lb.i + d + lb.list.length) % lb.list.length; showLB(); }
  document.getElementById("lb-close").onclick = closeLB;
  document.getElementById("lb-prev").onclick = () => stepLB(-1);
  document.getElementById("lb-next").onclick = () => stepLB(1);
  lb.el.addEventListener("click", (e) => { if (e.target === lb.el) closeLB(); });
  document.addEventListener("keydown", (e) => {
    if (lb.el.hidden) return;
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowLeft") stepLB(-1);
    if (e.key === "ArrowRight") stepLB(1);
  });

  // ---------- Build trips ----------
  const tripLayers = {};
  const listEl = document.getElementById("trip-list");

  TRIPS.forEach((trip) => {
    const group = L.featureGroup().addTo(map);
    const stops = trip.stops;

    // Route segments
    for (let i = 1; i < stops.length; i++) {
      const a = [stops[i - 1].lat, stops[i - 1].lng], b = [stops[i].lat, stops[i].lng];
      const segType = stops[i].segmentType || trip.type;
      const pts = segType === "flight" ? arc(a, b) : (stops[i].path || [a, b]);
      const line = L.polyline(pts, { color: trip.color, ...(LINE_STYLES[segType] || LINE_STYLES.road) }).addTo(group);
      if (segType === "road" && !stops[i].path) roadRoute(a, b).then((r) => line.setLatLngs(r)).catch(() => {});
    }

    // Stops (skip duplicate end marker if it returns to start)
    stops.forEach((s, idx) => {
      const isReturn = idx === stops.length - 1 && idx > 0 &&
        s.lat === stops[0].lat && s.lng === stops[0].lng;
      const photos = s.photos || [];
      const icon = L.divIcon({
        className: "",
        html: `<div class="stop-dot ${photos.length ? "has-photos" : ""}" style="background:${trip.color}"></div>`,
        iconSize: photos.length ? [18, 18] : [14, 14],
        iconAnchor: photos.length ? [9, 9] : [7, 7],
      });
      const m = L.marker([s.lat, s.lng], { icon, opacity: isReturn ? 0 : 1, interactive: !isReturn }).addTo(group);
      if (isReturn) return;

      // Date label (combine with return date if round trip)
      const returnStop = stops.length > 1 && idx === 0 &&
        stops.at(-1).lat === s.lat && stops.at(-1).lng === s.lng ? stops.at(-1) : null;
      const end = returnStop ? returnStop.date : s.dateEnd;
      const label = end ? `${fmtShort(s.date)} – ${fmtShort(end)}` : fmtShort(s.date);
      if (label) m.bindTooltip(label, { permanent: true, direction: s.labelDir || "right",
        offset: { left: [-10, 0], top: [0, -10], bottom: [0, 10] }[s.labelDir] || [10, 0], className: "date-label" });

      const thumbs = photos.length
        ? `<div class="thumbs">${photos.map((p, k) =>
            `<div class="thumb ${p.video ? "is-video" : ""}"><img src="${p.thumb || p.src}" alt="${p.caption || s.name}" data-k="${k}" loading="lazy"></div>`).join("")}</div>`
        : `<div class="no-photos">No photos yet</div>`;
      const when = end ? `${fmtDate(s.date)} – ${fmtDate(end)}` : fmtDate(s.date);
      const popup = L.popup({ maxWidth: 300, minWidth: 220 }).setContent(`
        <div class="popup">
          <div class="trip-tag" style="color:${trip.color}">${trip.name}</div>
          <h3>${s.name}</h3>
          <div class="when">${when}${s.note ? " · " + s.note : ""}</div>
          ${thumbs}
        </div>`);
      m.bindPopup(popup);
      m.on("popupopen", (e) => {
        e.popup.getElement().querySelectorAll(".thumbs img").forEach((img) =>
          img.addEventListener("click", () => openLB(photos, +img.dataset.k)));
      });
    });

    tripLayers[trip.id] = group;

    // Sidebar item
    const dates = stops.flatMap((s) => [s.date, s.dateEnd]).filter(Boolean).sort();
    const nPhotos = stops.reduce((n, s) => n + (s.photos || []).length, 0);
    const li = document.createElement("li");
    li.className = "trip-item";
    li.innerHTML = `
      <div class="name"><span class="swatch" style="background:${trip.color}"></span>${trip.name}</div>
      <div class="meta">${fmtDate(dates[0])} – ${fmtDate(dates.at(-1))} · ${nPhotos} photos & videos</div>
      ${trip.description ? `<div class="desc">${trip.description}</div>` : ""}`;
    li.onclick = () => focusTrip(trip.id, li);
    listEl.appendChild(li);
  });

  function focusTrip(id, li) {
    Object.entries(tripLayers).forEach(([tid, g]) => {
      g.eachLayer((l) => {
        if (l.setStyle) l.setStyle({ opacity: tid === id ? 0.95 : 0.15 });
        if (l.setOpacity && l.options.interactive !== false) l.setOpacity(tid === id ? 1 : 0.25);
      });
    });
    document.querySelectorAll(".trip-item").forEach((el) => el.classList.toggle("active", el === li));
    map.flyToBounds(tripLayers[id].getBounds().pad(0.25), { duration: 0.8 });
    document.body.classList.remove("sidebar-open");
  }

  document.getElementById("show-all").onclick = () => {
    Object.values(tripLayers).forEach((g) => g.eachLayer((l) => {
      if (l.setStyle) l.setStyle({ opacity: 0.9 });
      if (l.setOpacity && l.options.interactive !== false) l.setOpacity(1);
    }));
    document.querySelectorAll(".trip-item").forEach((el) => el.classList.remove("active"));
    const all = L.featureGroup(Object.values(tripLayers));
    map.flyToBounds(all.getLayers().length ? all.getBounds().pad(0.2) : US_BOUNDS, { duration: 0.8 });
  };

  document.getElementById("toggle-labels").onchange = (e) =>
    document.body.classList.toggle("no-labels", !e.target.checked);
  document.getElementById("sidebar-toggle").onclick = () =>
    document.body.classList.toggle("sidebar-open");
})();
