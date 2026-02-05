
  // 1. Initialize AOS
  document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100
    });
  });

  // 2. 01/03 Hero Counter Logic
  const indicators = document.querySelectorAll('.indicator');
  const heroCounter = document.getElementById('hero-current-val'); // Ensure this ID is in your Hero HTML
  let currentHeroSlide = 0;

  function updateHeroCounter(index) {
    if (heroCounter) {
      heroCounter.innerText = (index + 1).toString().padStart(2, '0');
    }
    indicators.forEach((ind, i) => {
      ind.classList.toggle('active', i === index);
    });
  }

  // Auto-cycle Hero 01/03 every 5 seconds
  setInterval(() => {
    currentHeroSlide = (currentHeroSlide + 1) % indicators.length;
    updateHeroCounter(currentHeroSlide);
  }, 5000);

  // 3. Stats Counter Animation
  const counters = document.querySelectorAll('.counter');
  
  const startCounter = (el) => {
    const target = +el.getAttribute('data-target');
    const count = +el.innerText;
    const increment = target / 100;

    if (count < target) {
      el.innerText = Math.ceil(count + increment);
      setTimeout(() => startCounter(el), 20);
    } else {
      el.innerText = target;
    }
  };

  // Intersection Observer to start stats animation when visible
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 1.0 });

  counters.forEach(counter => statsObserver.observe(counter));
