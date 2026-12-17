const TZ = "Asia/Kolkata";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";
const fmtDate = d => d.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:TZ});
const fmtTime = d => d.toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit",timeZone:TZ}).toUpperCase() + " IST";
const localNote = d => {
  const mine = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (!mine || mine === TZ || mine === "Asia/Calcutta") return "";
  return ` <span class="local">(${d.toLocaleTimeString([], {hour:"numeric",minute:"2-digit",timeZoneName:"short"})} your time)</span>`;
};

function card(w, featured){
  const start = new Date(w.start), end = new Date(start.getTime() + (w.duration_minutes||60)*60000);
  const live = Date.now() >= start && Date.now() < end;
  const reg = safeUrl(w.register_link), img = safeUrl(w.image);
  return `<article class="card${featured?" featured":""}" data-start="${start.getTime()}">
    ${img ? `<img src="${esc(img)}" alt="">` : ""}
    <span class="pill${live?" live":""}">${live ? "LIVE NOW" : featured ? "NEXT WEBINAR" : "COMING UP"}</span>
    <h2>${esc(w.title)}</h2>
    <p class="meta"><strong>${fmtDate(start)}</strong></p>
    <p class="meta">${fmtTime(start)}</p>
    <p class="meta">Duration: ${w.duration_minutes||60} min</p>
    ${w.speaker ? `<p class="meta">With <strong>${esc(w.speaker)}</strong></p>` : ""}
    ${w.description ? `<p class="desc">${esc(w.description)}</p>` : ""}
    ${featured && !live ? `<div class="count" aria-label="Time until start"><div><b data-u="d">0</b><span>days</span></div><div><b data-u="h">0</b><span>hrs</span></div><div><b data-u="m">0</b><span>min</span></div><div><b data-u="s">0</b><span>sec</span></div></div>` : ""}
    ${reg ? `<a class="btn${featured?"":" ghost"}" href="${esc(reg)}" target="_blank" rel="noopener">${live ? "Join / Register now" : (w.price ? `Register · ${esc(w.price)}` : "Register free")}</a>` : ""}
  </article>`;
}

function tick(){
  const el = document.querySelector(".featured[data-start]"); if(!el) return;
  let ms = Math.max(0, +el.dataset.start - Date.now());
  const parts = {d:Math.floor(ms/864e5), h:Math.floor(ms/36e5)%24, m:Math.floor(ms/6e4)%60, s:Math.floor(ms/1e3)%60};
  for (const k in parts){ const b = el.querySelector(`[data-u="${k}"]`); if(b) b.textContent = parts[k]; }
}

fetch("webinars.json?v=" + Date.now(), {cache:"no-store"})
  .then(r => r.json())
  .then(data => {
    if (data.organisation) document.getElementById("org").textContent = data.organisation;
    document.getElementById("tagline").textContent = data.tagline || "";
    const now = Date.now();
    const upcoming = (data.webinars||[])
      .filter(w => w.start && new Date(w.start).getTime() + (w.duration_minutes||60)*60000 > now)
      .sort((a,b) => new Date(a.start) - new Date(b.start));
    const list = document.getElementById("list");
    if (!upcoming.length){
      list.innerHTML = `<div class="card empty"><h2>New webinars coming soon</h2><p class="desc">Check back here, this page always shows the next one.</p>${safeUrl(data.contact_link)?`<a class="btn" href="${esc(data.contact_link)}" target="_blank" rel="noopener">Stay updated</a>`:""}</div>`;
    } else {
      list.innerHTML = card(upcoming[0], true) + (upcoming.length > 1 ? `<p class="sub">Also coming up</p>` + upcoming.slice(1).map(w => card(w,false)).join("") : "");
      tick(); setInterval(tick, 1000);
    }
    document.getElementById("foot").innerHTML = `© ${new Date().getFullYear()} ${esc(data.organisation||"Explore YourSpace Academy")}`;
  })
  .catch(() => { document.getElementById("list").innerHTML = `<p class="card empty">Could not load webinars. Please refresh.</p>`; });
