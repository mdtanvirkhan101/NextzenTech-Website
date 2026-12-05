// Booking / Demo Form Validation & Package Pre-selection

document.addEventListener('DOMContentLoaded', () => {
  const demoForm = document.getElementById('demoForm');
  const packageSelect = document.getElementById('packageSelect');
  const formFeedback = document.getElementById('formFeedback');
  const selectPlanButtons = document.querySelectorAll('.select-plan-btn');

  // Pre-select package and scroll smoothly to #booking-demo
  selectPlanButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const planName = btn.getAttribute('data-plan');
      if (packageSelect && planName) {
        packageSelect.value = planName;
      }
      const bookingSection = document.getElementById('booking-demo');
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Form validation & confirmation
  if (demoForm) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = document.getElementById('fullName').value.trim();
      const companyName = document.getElementById('companyName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const selectedPkg = packageSelect ? packageSelect.value : 'Live Demo';

      if (!fullName || !companyName || !phone || !email) {
        showFeedback('Please fill in all required fields (Name, Company, Phone, and Email).', true);
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFeedback('Please enter a valid email address.', true);
        return;
      }

      showFeedback(
        `✓ Thank you, ${fullName}! Your request for "${selectedPkg}" is confirmed. Our team will contact you shortly, or call 09639152662.`,
        false
      );
      demoForm.reset();
    });
  }

  function showFeedback(message, isError) {
    if (!formFeedback) return;
    formFeedback.textContent = message;
    formFeedback.classList.remove('hidden', 'text-emerald-600', 'text-rose-600');
    formFeedback.classList.add(isError ? 'text-rose-600' : 'text-emerald-600');
  }
});
