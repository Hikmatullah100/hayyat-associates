/**
 * Hayyat Associates & Builders
 * Navigation & Sticky Header Controller
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const primaryNav = document.getElementById('primary-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    // 1. Sticky Header Scroll State
    const handleHeaderScroll = () => {
      if (!header) return;
      if (window.scrollY > 24) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();

    // 2. Active Navigation Link Detection
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach((link) => {
      const linkHref = link.getAttribute('href');
      if (linkHref === currentPath) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });

    // 3. Mobile Drawer Toggle
    const closeMobileMenu = () => {
      if (!menuToggle || !primaryNav) return;
      menuToggle.setAttribute('aria-expanded', 'false');
      primaryNav.classList.remove('is-open');
    };

    const toggleMobileMenu = () => {
      if (!menuToggle || !primaryNav) return;
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      primaryNav.classList.toggle('is-open', !isExpanded);
    };

    if (menuToggle && primaryNav) {
      menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMobileMenu();
      });

      // Close menu when clicking a navigation link
      navLinks.forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (
          primaryNav.classList.contains('is-open') &&
          !primaryNav.contains(e.target) &&
          !menuToggle.contains(e.target)
        ) {
          closeMobileMenu();
        }
      });

      // Close menu on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && primaryNav.classList.contains('is-open')) {
          closeMobileMenu();
          menuToggle.focus();
        }
      });

      // Reset menu state if resized above mobile breakpoint
      window.addEventListener('resize', () => {
        if (window.innerWidth > 920) {
          closeMobileMenu();
        }
      });
    }
  });
})();