(() => {
  const data = [
    {
      title: "Clarity, discipline, and a long-term investment mindset.",
      text: "Their approach is clear and well-structured, which made the entire process easy to trust.",
      name: "Nizam",
      avatar: "assets/image/avatar-1.jpg",
      rating: "4.9/5"
    },
    {
      title: "A transparent and well-governed investment process.",
      text: "We appreciated the disciplined framework and clear communication throughout the partnership.",
      name: "Ayaan",
      avatar: "assets/image/avatar-2.jpg",
      rating: "5.0/5"
    }
  ];

  let index = 0;
  const track = document.getElementById("testimonialTrack");
  const next = document.getElementById("nextTestimonial");
  const prev = document.getElementById("prevTestimonial");

  function render(direction = 1) {
    const offset = direction > 0 ? -20 : 20;

    track.style.transform = `translateX(${offset}px)`;
    track.style.opacity = "0";

    setTimeout(() => {
      const t = data[index];

      track.innerHTML = `
        <div class="testimonial-slide">
          <h3 class="text-4xl font-semibold leading-tight mb-6">
            ${t.title}
          </h3>
          <p class="text-lg text-slate-600 mb-10 max-w-xl">
            ${t.text}
          </p>
          <div class="flex items-center gap-4">
            <img src="${t.avatar}" class="w-12 h-12 rounded-full object-cover" />
            <div class="flex items-center gap-2">
              <span class="font-medium">${t.name}</span>
              <span class="text-sm text-slate-500">${t.rating}</span>
              <span class="text-yellow-400">★★★★★</span>
            </div>
          </div>
        </div>
      `;

      track.style.transform = "translateX(0)";
      track.style.opacity = "1";
    }, 250);
  }

  next.onclick = () => {
    index = (index + 1) % data.length;
    render(1);
  };

  prev.onclick = () => {
    index = (index - 1 + data.length) % data.length;
    render(-1);
  };
})();
