const servicesSection = document.getElementById("services-section");
const servicesScroll = document.getElementById("services-scroll");

let isActive = false;

const observer = new IntersectionObserver(
  ([entry]) => {
    isActive = entry.isIntersecting;
  },
  { threshold: 0.6 }
);

observer.observe(servicesSection);

window.addEventListener(
  "wheel",
  (e) => {
    if (!isActive) return;

    const delta = e.deltaY;
    const atTop = servicesScroll.scrollTop === 0;
    const atBottom =
      servicesScroll.scrollTop + servicesScroll.clientHeight >=
      servicesScroll.scrollHeight - 1;

    if ((delta > 0 && !atBottom) || (delta < 0 && !atTop)) {
      e.preventDefault();
      servicesScroll.scrollTop += delta;
    }
  },
  { passive: false }
);
