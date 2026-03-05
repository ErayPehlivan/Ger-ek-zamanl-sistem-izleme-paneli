let lang = "tr";

const t = {
  tr: {
    title: "Sistem İzleme Paneli",
    subtitle: "Arka planda çalışan servislerin durumunu gösteren görsel prototip.",
    overallTitle: "Tüm Sistemler Çalışıyor",
    active: "Aktif",
    maintenance: "Bakımda",
    badge: "Canlı Prototip",
    metaLeft: "uptime",
    metaRight: "latency",
  },
  en: {
    title: "System Status Panel",
    subtitle: "Visual prototype showing background service status.",
    overallTitle: "All Systems Operational",
    overallSub: "No real data yet — UI prototype only.",
    active: "Active",
    maintenance: "Maintenance",
    badge: "Live Prototype",
    metaLeft: "uptime",
    metaRight: "latency",
  }
};

const services = [
  { name: "AI Music Engine", status: "active", uptime: "99.98%", latency: "42ms" },
  { name: "Data Analyzer", status: "active", uptime: "99.95%", latency: "38ms" },
  { name: "User Database", status: "maintenance", uptime: "—", latency: "—" },
  { name: "System Cloud", status: "active", uptime: "100%", latency: "21ms" },
];

function render(){
  // header texts
  document.getElementById("title").textContent = t[lang].title;
  document.getElementById("subtitle").textContent = t[lang].subtitle;
  document.getElementById("overallTitle").textContent = t[lang].overallTitle;
  document.getElementById("overallSub").textContent = t[lang].overallSub;

  // cards
  const grid = document.getElementById("grid");
  grid.innerHTML = services.map(s => {
    const isActive = s.status === "active";
    const dot = isActive ? "green" : "yellow";
    const statusText = isActive ? t[lang].active : t[lang].maintenance;

    return `
      <article class="card">
        <div class="row">
          <div class="left">
            <div class="name">${s.name}</div>
            <div class="desc">Status widget • ${lang === "tr" ? "görsel taslak" : "visual mock"}</div>
          </div>
          <div class="badge">${t[lang].badge}</div>
        </div>

        <div class="statusLine">
          <div class="status">
            <span class="dot ${dot}" aria-hidden="true"></span>
            <span>${statusText}</span>
          </div>

          <div class="metrics">
            <div>${t[lang].metaLeft}: <code>${s.uptime}</code></div>
            <div>${t[lang].metaRight}: <code>${s.latency}</code></div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

document.getElementById("langBtn").onclick = () => {
  lang = lang === "tr" ? "en" : "tr";
  document.getElementById("langBtn").textContent = lang === "tr" ? "EN" : "TR";
  render();
};

// clock
function tick(){
  const d = new Date();
  const pad = n => String(n).padStart(2,"0");
  document.getElementById("clock").textContent =
    `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

render();
tick();
setInterval(tick, 1000);