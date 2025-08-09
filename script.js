// Minimal interactivity: booking modal, mobile nav, lazy load images, simple form actions
document.addEventListener('DOMContentLoaded', ()=>{

  const modal = document.getElementById('bookingModal');
  const openBtns = [document.getElementById('bookNow'), document.getElementById('bookNow2')];
  const closeBtn = modal.querySelector('.modal-close');
  const mobileToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('mobileNav');
  const yearEl = document.getElementById('year');
  yearEl.textContent = new Date().getFullYear();

  openBtns.forEach(b=>b && b.addEventListener('click', ()=> openModal()));
  closeBtn.addEventListener('click', ()=> closeModal());
  modal.addEventListener('click', (e)=> { if(e.target === modal) closeModal(); });

  function openModal(){
    modal.hidden = false;
    modal.setAttribute('aria-hidden','false');
    modal.querySelector('input')?.focus();
  }
  function closeModal(){
    modal.hidden = true;
    modal.setAttribute('aria-hidden','true');
  }

  mobileToggle.addEventListener('click', ()=>{
    const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', String(!expanded));
    if (mobileNav.hidden) { mobileNav.hidden = false; } else { mobileNav.hidden = true; }
  });

  // Lazy-load images (simple)
  const lazyImgs = document.querySelectorAll('img.lazy');
  if ('IntersectionObserver' in window && lazyImgs.length){
    const io = new IntersectionObserver((entries, obs)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          const img = e.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          obs.unobserve(img);
        }
      });
    }, {rootMargin:'200px'});
    lazyImgs.forEach(i=> io.observe(i));
  } else {
    lazyImgs.forEach(img => img.src = img.dataset.src);
  }

  // Form handlers - placeholder. Replace with your endpoint (server) or use formspree/Google forms
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Request sent. We will contact you shortly. (Replace with real backend.)');
    contactForm.reset();
  });

  const bookingForm = document.getElementById('bookingForm');
  bookingForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Booking request received. We will call/WhatsApp you. (Replace with real backend)');
    bookingForm.reset();
    closeModal();
  });
});
