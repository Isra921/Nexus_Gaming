export const money = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

export function metricCard(item) {
  return `
    <article class="metric-card">
      <span>${item.label}</span>
      <strong>${item.value}</strong>
      <p>${item.detail}</p>
    </article>
  `;
}

export function valueCard(item) {
  return `
    <article class="value-card">
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </article>
  `;
}

export function diffCard(item) {
  return `
    <article class="diff-card">
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </article>
  `;
}

export function roadmapCard(item) {
  return `
    <article class="roadmap-card">
      <span class="roadmap-phase">${item.phase}</span>
      <span class="roadmap-time">${item.timeframe}</span>
      <h3>${item.title}</h3>
      <ul>${item.items.map((entry) => `<li>${entry}</li>`).join("")}</ul>
    </article>
  `;
}

export function serviceCard(item) {
  return `
    <article class="service-card">
      <span>${item.kicker}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <div class="tag-row">
        ${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
      </div>
    </article>
  `;
}

export function talentCard(talent, root = ".", featured = false) {
  const src = `${root}/${talent.image}`;
  return `
    <article class="talent-card" data-category="${talent.category}" data-search="${[
      talent.name,
      talent.platform,
      talent.category,
      talent.game,
      talent.location,
    ]
      .join(" ")
      .toLowerCase()}">
      <div class="talent-image">
        <img src="${src}" alt="Retrato estilizado de ${talent.name}" loading="lazy" />
      </div>
      <div class="talent-content">
        <div class="talent-name-row">
          <div>
            <span class="talent-meta">${talent.category}</span>
            <h3>${talent.name}</h3>
          </div>
          <span class="platform-pill">${talent.platform}</span>
        </div>
        <p>${talent.game}</p>
        <div class="talent-stats">
          <div><span>Seguidores</span><strong>${talent.followers}</strong></div>
          <div><span>Viewers</span><strong>${talent.viewers}</strong></div>
          <div><span>Engagement</span><strong>${talent.engagement}</strong></div>
        </div>
        <div class="talent-tags">
          ${talent.strengths.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
        ${
          featured
            ? `<a class="button button-secondary" href="${root}/pages/talentos.html">Ver perfil</a>`
            : `<button class="button button-secondary" type="button" data-open-talent="${talent.id}">Ver perfil</button>`
        }
      </div>
    </article>
  `;
}

export function talentModal(talent, root = ".") {
  return `
    <img src="${root}/${talent.image}" alt="Retrato estilizado de ${talent.name}" />
    <div class="modal-detail">
      <p class="eyebrow">${talent.tier}</p>
      <h2>${talent.name}</h2>
      <p>${talent.bio}</p>
      <div class="talent-stats">
        <div><span>Tarifa base</span><strong>${talent.rate}</strong></div>
        <div><span>Ciudad</span><strong>${talent.location}</strong></div>
        <div><span>Plataforma</span><strong>${talent.platform}</strong></div>
      </div>
      <ul>
        ${talent.strengths.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <a class="button button-primary" href="${root}/pages/contacto.html">Solicitar este talento</a>
    </div>
  `;
}

export function packageCard(item) {
  return `
    <article class="package-card ${item.featured ? "featured-package" : ""}">
      <span>${item.featured ? "Recomendado" : "Paquete"}</span>
      <h3>${item.name}</h3>
      <strong class="package-price">${item.price}</strong>
      <p>${item.description}</p>
      <ul>${item.items.map((entry) => `<li>${entry}</li>`).join("")}</ul>
      <a class="button ${item.featured ? "button-primary" : "button-secondary"}" href="contacto.html">Cotizar</a>
    </article>
  `;
}

export function faqItem(item, index) {
  return `
    <article class="faq-item ${index === 0 ? "open" : ""}">
      <button class="faq-question" type="button">${item.question}</button>
      <div class="faq-answer"><p>${item.answer}</p></div>
    </article>
  `;
}

export function caseCard(item) {
  return `
    <article class="case-card">
      <span>${item.brand}</span>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <div class="case-metrics">
        ${item.metrics.map((metric) => `<div><strong>${metric}</strong><span>${item.objective}</span></div>`).join("")}
      </div>
    </article>
  `;
}
