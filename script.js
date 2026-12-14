const projectGrid = document.getElementById("project-grid");
const testimonialGrid = document.getElementById("testimonial-grid");

projectGrid.innerHTML = portfolioProjects.map(project => {
  const preview = project.image
    ? `<img src="${project.image}" alt="${project.imageAlt}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.hidden=false"><div class="image-placeholder" hidden><strong>${project.title}</strong><small>BUSINESS INTELLIGENCE</small></div>`
    : `<div class="image-placeholder"><strong>${project.title}</strong><small>DATA · ANALYSIS · INSIGHTS</small></div>`;
  const liveLink = project.live ? `<a href="${project.live}" target="_blank" rel="noreferrer">View dashboard ↗</a>` : "";
  return `
    <article class="project-card">
      <div class="project-image">${preview}<span class="project-type">${project.category}</span></div>
      <div class="project-body">
        <div class="project-meta"><span>PROJECT ${project.number}</span><span>${project.disclaimer}</span></div>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
        <div class="project-tags">${project.tools.map(tool => `<span>${tool}</span>`).join("")}</div>
        <div class="project-links"><a href="${project.repo}" target="_blank" rel="noreferrer">Project details ↗</a>${liveLink}</div>
      </div>
    </article>`;
}).join("");

testimonialGrid.innerHTML = clientTestimonials.map(review => `
  <article class="testimonial-card">
    <div class="stars" aria-label="Five out of five stars">★★★★★</div>
    <blockquote>“${review.quote}”</blockquote>
    <footer><b>${review.source}</b><span>${review.context}</span></footer>
  </article>
`).join("");

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();