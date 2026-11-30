/**
 * Hayyat Associates & Builders
 * Portfolio Filtering & Project Details Controller
 */

(function () {
  'use strict';

  function buildProjectCardHtml(project, headingTag = 'h3') {
    return `
      <article class="project-card reveal is-revealed">
        <div class="project-thumb">
          <img src="${project.image}" alt="${project.title}" loading="lazy" />
          <div class="project-badges">
            <span class="badge badge-category">${project.category}</span>
            ${project.isDemo ? '<span class="badge badge-demo">Demo Sample</span>' : ''}
          </div>
        </div>
        <div class="project-body">
          <div class="project-meta">${project.location} &bull; ${project.status}</div>
          <${headingTag} class="project-title">${project.title}</${headingTag}>
          <p class="project-excerpt">${project.summary}</p>
          <a href="project-details.html?slug=${encodeURIComponent(project.slug)}" class="service-link">
            View Project Details &rarr;
          </a>
        </div>
      </article>
    `;
  }

  async function initPortfolioPage() {
    const grid = document.getElementById('portfolio-projects-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (!grid || !window.HayyatDataStore) return;

    const allProjects = await window.HayyatDataStore.getAllProjects();

    const renderFiltered = (filterValue) => {
      const filtered = allProjects.filter((project) => {
        if (filterValue === 'all') return true;
        return project.category === filterValue || project.status === filterValue;
      });

      if (!filtered.length) {
        grid.innerHTML = '<p class="body-text">No projects match the selected filter.</p>';
        return;
      }

      grid.innerHTML = filtered.map((p) => buildProjectCardHtml(p, 'h2')).join('');
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => {
          b.classList.remove('btn-primary');
          b.classList.add('btn-secondary');
        });
        btn.classList.remove('btn-secondary');
        btn.classList.add('btn-primary');
        renderFiltered(btn.getAttribute('data-filter'));
      });
    });

    renderFiltered('all');
  }

  async function initProjectDetailsPage() {
    const titleEl = document.getElementById('detail-title');
    if (!titleEl || !window.HayyatDataStore) return;

    const allProjects = await window.HayyatDataStore.getAllProjects();
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const project = allProjects.find((p) => p.slug === slug) || allProjects[0];
    if (!project) return;

    document.title = `${project.title} | Hayyat Associates & Builders`;
    titleEl.textContent = project.title;

    const eyebrowEl = document.getElementById('detail-eyebrow');
    const metaEl = document.getElementById('detail-meta');
    const summaryEl = document.getElementById('detail-summary');
    const overviewEl = document.getElementById('detail-overview');
    const specsEl = document.getElementById('detail-specs');
    const mainImg = document.getElementById('detail-main-img');
    const thumbsContainer = document.getElementById('detail-gallery-thumbs');
    const relatedGrid = document.getElementById('related-projects-grid');

    if (eyebrowEl) eyebrowEl.textContent = `${project.category.toUpperCase()} • ${project.status.toUpperCase()}`;
    if (metaEl) metaEl.textContent = `${project.location}${project.isDemo ? ' • Demo Showcase Entry' : ''}`;
    if (summaryEl) summaryEl.textContent = project.summary;
    if (overviewEl) overviewEl.textContent = project.overview || project.summary;

    const gallery = Array.isArray(project.gallery) && project.gallery.length ? project.gallery : [project.image];
    if (mainImg) {
      mainImg.src = gallery[0];
      mainImg.alt = project.title;
    }

    if (thumbsContainer) {
      thumbsContainer.innerHTML = gallery
        .map(
          (src, idx) => `
          <button
            type="button"
            class="gallery-thumb-btn"
            data-src="${src}"
            aria-label="View project image ${idx + 1}"
            style="border: 2px solid ${idx === 0 ? 'var(--color-gold)' : 'var(--border-light)'}; border-radius: var(--radius-sm); overflow: hidden; aspect-ratio: 16 / 10;">
            <img src="${src}" alt="${project.title} gallery view ${idx + 1}" style="width:100%; height:100%; object-fit:cover;" />
          </button>
        `
        )
        .join('');

      thumbsContainer.querySelectorAll('.gallery-thumb-btn').forEach((thumbBtn) => {
        thumbBtn.addEventListener('click', () => {
          if (mainImg) mainImg.src = thumbBtn.getAttribute('data-src');
          thumbsContainer.querySelectorAll('.gallery-thumb-btn').forEach((btn) => {
            btn.style.borderColor = 'var(--border-light)';
          });
          thumbBtn.style.borderColor = 'var(--color-gold)';
        });
      });
    }

    if (specsEl && Array.isArray(project.specs)) {
      specsEl.innerHTML = project.specs.map((spec) => `<li>${spec}</li>`).join('');
    }

    if (relatedGrid) {
      const related = allProjects.filter((p) => p.id !== project.id);
      relatedGrid.innerHTML = related.map((p) => buildProjectCardHtml(p, 'h3')).join('');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPortfolioPage();
    initProjectDetailsPage();
  });
})();