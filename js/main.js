/**
 * Hayyat Associates & Builders
 * Core Application Logic & Supabase-Ready Data Store
 */

(function () {
  'use strict';

  /**
   * Centralized Project Data Store
   * Designed so a future Supabase client fetch can replace `demoProjects`
   * without changing DOM rendering templates across index.html, projects.html, or project-details.html.
   */
  window.HayyatDataStore = {
    demoProjects: [
      {
        id: 'demo-res-01',
        slug: 'modern-villa-concept-islamabad',
        title: 'Modern 1-Kanal Residence (Demo Showcase)',
        category: 'Residential',
        status: 'Completed',
        location: 'Islamabad, Pakistan',
        featured: true,
        isDemo: true,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
        summary: 'Sample residential construction showcase illustrating contemporary elevation work, reinforced concrete framing, and turnkey finishing standards.'
      },
      {
        id: 'demo-com-02',
        slug: 'commercial-corporate-plaza-concept',
        title: 'Corporate Office Plaza (Demo Showcase)',
        category: 'Commercial',
        status: 'Ongoing',
        location: 'Islamabad, Pakistan',
        featured: true,
        isDemo: true,
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
        summary: 'Sample multi-story commercial building showcase demonstrating structural grid execution, curtain-wall glazing prep, and MEP coordination.'
      },
      {
        id: 'demo-str-03',
        slug: 'grey-structure-development-concept',
        title: 'Reinforced Grey Structure Build (Demo Showcase)',
        category: 'Residential',
        status: 'Completed',
        location: 'Islamabad, Pakistan',
        featured: true,
        isDemo: true,
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80',
        summary: 'Sample structural engineering showcase highlighting foundation waterproofing, seismic-compliant RCC columns, and precision masonry.'
      }
    ],

    async getFeaturedProjects() {
      // Future Supabase integration point:
      // const { data, error } = await supabase.from('projects').select('*').eq('featured', true);
      return this.demoProjects.filter((project) => project.featured);
    }
  };

  /**
   * Render Featured Projects on Homepage
   */
  async function renderFeaturedProjects() {
    const grid = document.getElementById('featured-projects-grid');
    if (!grid) return;

    const projects = await window.HayyatDataStore.getFeaturedProjects();

    grid.innerHTML = projects
      .map(
        (project) => `
        <article class="project-card reveal is-revealed">
          <div class="project-thumb">
            <img src="${project.image}" alt="${project.title}" loading="lazy" />
            <div class="project-badges">
              <span class="badge badge-category">${project.category}</span>
              ${project.isDemo ? '<span class="badge badge-demo">Demo Sample</span>' : ''}
            </div>
          </div>
          <div class="project-body">
            <div class="project-meta">${project.location} • ${project.status}</div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-excerpt">${project.summary}</p>
            <a href="project-details.html?slug=${encodeURIComponent(project.slug)}" class="service-link">
              View Project Details →
            </a>
          </div>
        </article>
      `
      )
      .join('');
  }

  /**
   * Scroll Reveal Animations via IntersectionObserver
   */
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  /**
   * Accessible FAQ Accordion
   */
  function initAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    if (!accordionHeaders.length) return;

    accordionHeaders.forEach((header) => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        const body = item.querySelector('.accordion-body');
        const isOpen = item.classList.contains('is-open');

        // Close sibling items for clean single-open behavior
        const parentAccordion = item.parentElement;
        parentAccordion.querySelectorAll('.accordion-item').forEach((sibling) => {
          sibling.classList.remove('is-open');
          const siblingBtn = sibling.querySelector('.accordion-header');
          const siblingBody = sibling.querySelector('.accordion-body');
          if (siblingBtn) siblingBtn.setAttribute('aria-expanded', 'false');
          if (siblingBody) siblingBody.style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add('is-open');
          header.setAttribute('aria-expanded', 'true');
          body.style.maxHeight = `${body.scrollHeight}px`;
        }
      });
    });
  }

  /**
   * Back-to-Top Button
   */
  function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY > 450) {
          backToTopBtn.classList.add('is-visible');
        } else {
          backToTopBtn.classList.remove('is-visible');
        }
      },
      { passive: true }
    );

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /**
   * Dynamic Copyright Year
   */
  function updateCopyrightYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // Initialize on DOM Ready
  document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedProjects();
    initScrollReveal();
    initAccordions();
    initBackToTop();
    updateCopyrightYear();
  });
})();