// Main UI Interactions: Mobile Menu, Client Sector Filter, Review Carousel Controls, Scroll Reveal

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 2. Client Industry Sector Filter
  const sectorButtons = document.querySelectorAll('.sector-btn');
  const clientCards = document.querySelectorAll('.client-card');

  sectorButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sector = btn.getAttribute('data-sector');

      sectorButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      clientCards.forEach((card) => {
        const cardSector = card.getAttribute('data-sector');
        if (sector === 'all' || cardSector === sector) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 3. Review Pagination Dots & Arrows (Visual Highlight)
  const dots = document.querySelectorAll('.review-dot');
  const prevBtn = document.getElementById('revPrev');
  const nextBtn = document.getElementById('revNext');
  let activeDot = 0;

  function updateDots(index) {
    activeDot = (index + dots.length) % dots.length;
    dots.forEach((d, i) => {
      d.classList.toggle('bg-sky-600', i === activeDot);
      d.classList.toggle('w-6', i === activeDot);
      d.classList.toggle('bg-slate-300', i !== activeDot);
      d.classList.toggle('w-2.5', i !== activeDot);
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => updateDots(activeDot - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => updateDots(activeDot + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => updateDots(i)));

  // 4. Scroll Reveal Animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // 5. Numbers Count-Up Animation on Scroll
  function runCountUp(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const target = parseFloat(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const val = (progress * target).toFixed(decimals);
      el.textContent = (decimals === 0 ? Math.round(progress * target).toLocaleString() : val) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const countObs = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCountUp(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );

  document.querySelectorAll('[data-count]').forEach((el) => countObs.observe(el));
});
