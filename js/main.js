import {
  brand,
  caseStudies,
  differentiators,
  faqs,
  homeMetrics,
  packages,
  roadmap,
  services,
  talents,
  values,
} from "./data.js";
import {
  caseCard,
  diffCard,
  faqItem,
  metricCard,
  money,
  packageCard,
  roadmapCard,
  serviceCard,
  talentCard,
  talentModal,
  valueCard,
} from "./components.js";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const page = document.body.dataset.page;
const rootPath = document.body.dataset.root || ".";

function setActiveNav() {
  $$("[data-nav-link]").forEach((link) => {
    link.classList.toggle("active", link.dataset.navLink === page);
  });
}

function setupMenu() {
  const toggle = $(".menu-toggle");
  const nav = $("[data-nav]");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

function setupCarousel() {
  const carousel = $("[data-carousel]");
  if (!carousel) return;
  const slides = $$(".banner-slide", carousel);
  const dotsWrap = $("[data-carousel-dots]", carousel);
  let current = 0;

  dotsWrap.innerHTML = slides
    .map((_, index) => `<button class="carousel-dot ${index === 0 ? "active" : ""}" type="button" aria-label="Ver banner ${index + 1}"></button>`)
    .join("");

  const dots = $$(".carousel-dot", dotsWrap);
  const goTo = (index) => {
    current = index;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  };

  dots.forEach((dot, index) => dot.addEventListener("click", () => goTo(index)));
  window.setInterval(() => goTo((current + 1) % slides.length), 5200);
}

function renderHome() {
  $("#homeMetrics").innerHTML = homeMetrics.map(metricCard).join("");
  $("#featuredTalent").innerHTML = talents.slice(0, 3).map((talent) => talentCard(talent, rootPath, true)).join("");
  $("#homeServices").innerHTML = services.map(serviceCard).join("");
  renderMetricsPanels();

  const missionText = $("#missionText");
  if (missionText) missionText.textContent = brand.mission;
  const visionText = $("#visionText");
  if (visionText) visionText.textContent = brand.vision;

  const valuesGrid = $("#valuesGrid");
  if (valuesGrid) valuesGrid.innerHTML = values.map(valueCard).join("");

  const diffGrid = $("#diffGrid");
  if (diffGrid) diffGrid.innerHTML = differentiators.map(diffCard).join("");

  const roadmapGrid = $("#roadmapGrid");
  if (roadmapGrid) roadmapGrid.innerHTML = roadmap.map(roadmapCard).join("");
}

function sparklineSVG(values = [], stroke = "#7ef2c6") {
  const w = 240;
  const h = 72;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const points = values
    .map((v, i) => {
      const x = (i / Math.max(values.length - 1, 1)) * w;
      const y = h - ((v - min) / Math.max(max - min, 1)) * h;
      return `${x},${y}`;
    })
    .join(" ");
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" width="100%" height="100%"><polyline points="${points}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/></svg>`;
}

function formatLarge(n) {
  if (n >= 1000000) return `${Math.round(n / 1000000)}M`;
  if (n >= 1000) return `${Math.round(n / 1000)}K`;
  return String(n);
}

function renderMetricsPanels() {
  const streamerEl = $("#streamerMetricsBody");
  const brandEl = $("#brandMetricsBody");
  if (!streamerEl || !brandEl) return;

  // Simulated data for streamer (realistic demo values)
  const streamerData = {
    kpis: [
      { label: "Viewers avg", value: "2.5K" },
      { label: "Pico (pv)", value: "12.9K" },
      { label: "Horas vistas", value: "12.4K" },
    ],
    chart: [3400, 4200, 3800, 5200, 6100, 5900, 7200, 8100, 7600, 6900, 8500, 7900, 7300, 9000],
    meta: [
      { label: "Plataforma", value: "Twitch" },
      { label: "Sesiones (últ.30d)", value: "23" },
      { label: "Engagement", value: "6.8%" },
    ],
    audience: { "18-24": "42%", "25-34": "36%", "35+": "22%" },
    notes: "Alto rendimiento en formatos largos. Recomendar 3 clips y 1 highlight por sesión.",
  };

  // Simulated data for brand (campaign demo values)
  const brandData = {
    kpis: [
      { label: "Impresiones", value: "1.2M" },
      { label: "Clicks", value: "18.4K" },
      { label: "Conversiones", value: "2.1K" },
    ],
    chart: [12000, 18000, 16000, 22000, 28000, 30000, 27000, 32000, 31000, 29500, 34000, 36000, 33000, 38000],
    meta: [
      { label: "CPM (estim)", value: "$120" },
      { label: "CPC (estim)", value: "$6.5" },
      { label: "CPL (estim)", value: "$18" },
    ],
    audience: { "18-24": "38%", "25-34": "40%", "35+": "22%" },
    notes: "Buena afinidad con audiencia objetivo; recomendamos 2 activaciones en canal y 1 pre-roll.",
  };

  streamerEl.innerHTML = `
    <div class="kpi-list">
      ${streamerData.kpis.map((k) => `<div class="kpi"><span>${k.label}</span><strong>${k.value}</strong></div>`).join("")}
    </div>
    <div class="chart">${sparklineSVG(streamerData.chart, "#7ef2c6")}</div>
    <div class="meta-row">${streamerData.meta.map(m => `<div><span>${m.label}</span><strong>${m.value}</strong></div>`).join("")}</div>
    <div class="btn-row"><a class="button button-secondary" href="pages/contacto.html">Solicitar media kit</a></div>
    <p class="eyebrow" style="margin-top:0.6rem;">Notas</p>
    <p>${streamerData.notes}</p>
  `;

  brandEl.innerHTML = `
    <div class="kpi-list">
      ${brandData.kpis.map((k) => `<div class="kpi"><span>${k.label}</span><strong>${k.value}</strong></div>`).join("")}
    </div>
    <div class="chart">${sparklineSVG(brandData.chart, "#8ab4ff")}</div>
    <div class="meta-row">${brandData.meta.map(m => `<div><span>${m.label}</span><strong>${m.value}</strong></div>`).join("")}</div>
    <div class="btn-row"><a class="button button-primary" href="pages/contacto.html">Pedir propuesta</a><a class="button button-secondary" href="pages/campanas.html">Ver caso similar</a></div>
    <p class="eyebrow" style="margin-top:0.6rem;">Resumen</p>
    <p>${brandData.notes}</p>
  `;

  // Small dynamic refresh to make numbers feel live (non-invasive)
  let tick = 0;
  const refresh = () => {
    tick++;
    // update small last-digit on KPIs
    $$(".metrics-panel .kpi strong").forEach((el, i) => {
      if (!el) return;
      const base = el.textContent.replace(/[^0-9]/g, "");
      if (!base) return;
      const delta = Math.round(Math.sin((tick + i) / 3) * (Math.random() * 6));
      el.textContent = formatLarge(Number(base) + delta);
    });
  };

  const timer = setInterval(refresh, 4200);
  // stop after a short while to avoid runaway timers in demo
  setTimeout(() => clearInterval(timer), 60000);
}

// Helpers to export and print metrics
function openPrintable(content, title = "Reporte") {
  const w = window.open("", "_blank", "noopener");
  if (!w) return;
  const cssPaths = [`${rootPath}/css/base.css`, `${rootPath}/css/layout.css`, `${rootPath}/css/components.css`];
  const links = cssPaths.map((p) => `<link rel="stylesheet" href="${p}">`).join("");
  const date = new Date().toLocaleString();
  const logo = `${rootPath}/assets/images/nexus-logo.svg`;
  const header = `
    <header style="display:flex;align-items:center;gap:0.75rem;padding:12px 18px;border-bottom:1px solid #e6e9f2;">
      <img src="${logo}" alt="Nexus" style="width:56px;height:56px;object-fit:contain;" />
      <div>
        <h1 style="margin:0;font-size:1.1rem;">${title}</h1>
        <div style="font-size:0.85rem;color:#6b7280;">Generado: ${date}</div>
      </div>
    </header>
  `;

  const wrapped = `<div style="padding:18px;max-width:900px;margin:0 auto;">${header}<main style="padding:12px 0;">${content}</main></div>`;
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${title}</title>${links}</head><body>${wrapped}</body></html>`);
  w.document.close();
  w.onload = () => {
    w.focus();
    w.print();
  };
}

function downloadJSON(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// Attach export buttons to panels after render
function attachPanelExports() {
  const streamerEl = $("#streamerMetricsBody");
  const brandEl = $("#brandMetricsBody");
  if (streamerEl) {
    const row = streamerEl.querySelector(".btn-row");
    if (row) {
    const pdf = document.createElement("button");
    pdf.className = "button button-secondary";
    pdf.textContent = "Exportar PDF";
    pdf.dataset.action = "export-pdf";
    const json = document.createElement("button");
    json.className = "button button-secondary";
    json.textContent = "Descargar JSON";
    json.dataset.action = "export-json";
    const zipBtn = document.createElement("button");
    zipBtn.className = "button button-secondary";
    zipBtn.textContent = "Descargar ZIP";
    zipBtn.dataset.action = "export-zip";
    row.appendChild(pdf);
    row.appendChild(json);
    row.appendChild(zipBtn);

      row.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;
          if (btn.dataset.action === "export-pdf") {
            // generate PDF via html2pdf
            const container = streamerEl;
            const opt = { jsPDF: { unit: 'pt', format: 'a4', orientation: 'portrait' }, margin: 12 };
            try {
              // html2pdf returns a promise chain; use toPdf().get('pdf') to access jsPDF
              html2pdf().set(opt).from(container).toPdf().get('pdf').then((pdf) => {
                const blob = pdf.output('blob');
                saveAs(blob, 'reporte-streamer.pdf');
              });
            } catch (e) {
              // fallback to printable window
              openPrintable(streamerEl.innerHTML, 'Reporte - Streamer');
            }
          }
          if (btn.dataset.action === "export-json") {
            const data = {
              type: "streamer",
              kpis: Array.from(streamerEl.querySelectorAll(".kpi")).map((k) => ({ label: k.querySelector("span").textContent, value: k.querySelector("strong").textContent })),
            };
            downloadJSON("streamer-metrics.json", data);
          }
          if (btn.dataset.action === "export-zip") {
            // create ZIP containing JSON, logo and generated PDF
            const data = {
              type: "streamer",
              kpis: Array.from(streamerEl.querySelectorAll(".kpi")).map((k) => ({ label: k.querySelector("span").textContent, value: k.querySelector("strong").textContent })),
            };
            const zip = new JSZip();
            zip.file('streamer-metrics.json', JSON.stringify(data, null, 2));
            const logoPath = `${rootPath}/assets/images/nexus-logo.svg`;
            fetch(logoPath).then(r => r.text()).then(svg => zip.file('logo.svg', svg)).catch(() => null).then(() => {
              // generate PDF and add to zip
              try {
                html2pdf().set({ jsPDF: { unit: 'pt', format: 'a4' }, margin: 12 }).from(streamerEl).toPdf().get('pdf').then((pdf) => {
                  const blob = pdf.output('blob');
                  zip.file('reporte-streamer.pdf', blob);
                  zip.generateAsync({ type: 'blob' }).then((content) => {
                    saveAs(content, 'media-kit-streamer.zip');
                  });
                }).catch(() => {
                  zip.generateAsync({ type: 'blob' }).then((content) => saveAs(content, 'media-kit-streamer.zip'));
                });
              } catch (e) {
                zip.generateAsync({ type: 'blob' }).then((content) => saveAs(content, 'media-kit-streamer.zip'));
              }
            });
          }
      });
    }
  }

  if (brandEl) {
    const row = brandEl.querySelector(".btn-row");
    if (row) {
      const pdf = document.createElement("button");
      pdf.className = "button button-secondary";
      pdf.textContent = "Exportar PDF";
      pdf.dataset.action = "export-pdf";
      const json = document.createElement("button");
      json.className = "button button-secondary";
      json.textContent = "Descargar JSON";
      json.dataset.action = "export-json";
      const zipBtn = document.createElement("button");
      zipBtn.className = "button button-secondary";
      zipBtn.textContent = "Descargar ZIP";
      zipBtn.dataset.action = "export-zip";
      row.appendChild(pdf);
      row.appendChild(json);
      row.appendChild(zipBtn);

      row.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;
        if (btn.dataset.action === "export-pdf") {
          openPrintable(brandEl.innerHTML, "Reporte - Marca");
        }
        if (btn.dataset.action === "export-json") {
          const data = {
            type: "brand",
            kpis: Array.from(brandEl.querySelectorAll(".kpi")).map((k) => ({ label: k.querySelector("span").textContent, value: k.querySelector("strong").textContent })),
          };
          downloadJSON("brand-metrics.json", data);
        }
      });
    }
  }
}

// Call attach after metrics render
const originalRenderMetricsPanels = renderMetricsPanels;
renderMetricsPanels = function () {
  originalRenderMetricsPanels();
  // slight delay to ensure DOM is updated
  setTimeout(attachPanelExports, 120);
};

function renderTalentCatalog() {
  const catalog = $("#talentCatalog");
  const search = $("#talentSearch");
  if (!catalog) return;
  catalog.innerHTML = talents.map((talent) => talentCard(talent, rootPath)).join("");
  let activeCategory = "all";

  const applyFilters = () => {
    const query = (search.value || "").trim().toLowerCase();
    $$(".talent-card", catalog).forEach((card) => {
      const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
      const matchesSearch = !query || card.dataset.search.includes(query);
      card.hidden = !(matchesCategory && matchesSearch);
    });
  };

  $$("[data-filter-group='category']").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filterValue;
      $$("[data-filter-group='category']").forEach((chip) => chip.classList.toggle("active", chip === button));
      applyFilters();
    });
  });

  search.addEventListener("input", applyFilters);
  setupTalentModal();
}

function setupTalentModal() {
  const modal = $("#talentModal");
  const content = $("#talentModalContent");
  if (!modal || !content) return;

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open-talent]");
    if (!button) return;
    const talent = talents.find((item) => item.id === button.dataset.openTalent);
    if (!talent) return;
    content.innerHTML = talentModal(talent, rootPath);
    modal.showModal();
  });

  $("[data-close-modal]").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
}

function renderServicesPage() {
  const servicesGrid = $("#servicesPageGrid");
  if (servicesGrid) servicesGrid.innerHTML = services.map(serviceCard).join("");

  const packageGrid = $("#packageGrid");
  if (packageGrid) packageGrid.innerHTML = packages.map(packageCard).join("");

  const faqList = $("#faqList");
  if (faqList) {
    faqList.innerHTML = faqs.map(faqItem).join("");
    $$(".faq-question", faqList).forEach((button) => {
      button.addEventListener("click", () => {
        button.closest(".faq-item").classList.toggle("open");
      });
    });
  }
}

function renderCampaignsPage() {
  const caseGrid = $("#caseGrid");
  if (caseGrid) caseGrid.innerHTML = caseStudies.map(caseCard).join("");

  const form = $("#campaignPlanner");
  const output = $("#plannerOutput");
  if (!form || !output) return;

  const goalLabels = {
    awareness: "alcance y recordación",
    traffic: "visitas medibles a tienda",
    conversion: "registros o ventas",
  };

  const update = () => {
    const goal = $("#goalInput").value;
    const count = Number($("#talentCountInput").value);
    const budget = Number($("#budgetInput").value);
    const agencyFee = budget * 0.15;
    const production = budget * 0.12;
    const talentPool = budget - agencyFee - production;
    const perTalent = talentPool / Math.max(count, 1);
    const expectedReach = Math.round((budget / 1000) * (goal === "awareness" ? 820 : goal === "traffic" ? 560 : 430));

    output.innerHTML = `
      <p class="eyebrow">Estimado inicial</p>
      <h2>${goalLabels[goal]}</h2>
      <div class="recommendation">
        <span>Recomendación</span>
        <strong>${count >= 5 ? "Squad Launch" : "Starter Drop"}</strong>
      </div>
      <div><span>Bolsa para talento</span><strong>${money.format(talentPool)}</strong></div>
      <div><span>Promedio por talento</span><strong>${money.format(perTalent)}</strong></div>
      <div><span>Fee agencia 15%</span><strong>${money.format(agencyFee)}</strong></div>
      <div><span>Alcance estimado</span><strong>${expectedReach.toLocaleString("es-MX")}</strong></div>
    `;
  };

  form.addEventListener("input", update);
  update();
}

function setupContactForm() {
  const form = $("#contactForm");
  const result = $("#contactResult");
  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const type = $("#contactType").value;
    const name = $("#nameInput").value.trim();
    const email = $("#emailInput").value.trim();
    const message = $("#messageInput").value.trim() || "Solicitud general de información.";

    result.innerHTML = `
      <p class="eyebrow">Solicitud preparada</p>
      <h2>${type === "Marca" ? "Brief para campaña" : "Solicitud de representación"}</h2>
      <div class="result-box"><span>Nombre</span><strong>${name}</strong></div>
      <div class="result-box"><span>Correo</span><strong>${email}</strong></div>
      <div class="result-box"><span>Mensaje</span><p>${message}</p></div>
      <p>Demo lista: en una versión con backend esto se enviaría al CRM de Nexus Gaming.</p>
    `;
  });
}

setActiveNav();
setupMenu();
setupCarousel();

if (page === "home") renderHome();
if (page === "talentos") renderTalentCatalog();
if (page === "servicios") renderServicesPage();
if (page === "campanas") renderCampaignsPage();
if (page === "contacto") setupContactForm();
if (page === "soy-streamer") renderMetricsPanels();
if (page === "soy-marca") renderMetricsPanels();

console.info(`Nexus Gaming ${page} listo.`);
