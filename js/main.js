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

console.info(`Nexus Gaming ${page} listo.`);
