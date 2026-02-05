(() => {
  const data = [
    {
      title: "Clarity, discipline, and a long-term investment mindset.",
      text: "Their approach is clear and well-structured, which made the entire process easy to trust.",
      name: "nizam",
      avatar: "assets/image/avatar-1.jpg",
      rating: "4.9/5"
    },
    {
      title: "Exceptional governance and strategic insight.",
      text: "Torola provided us with a roadmap that was both ambitious and achievable. Truly professional execution.",
      name: "Sarah Jenkins",
      avatar: "assets/image/avatar-2.jpg",
      rating: "5.0/5"
    }
  ];

  let index = 0;
  
  const track = document.getElementById("testimonialContent");
  const next = document.getElementById("nextBtn");
  const prev = document.getElementById("prevBtn");

  function render(direction) {
    // Smooth Fade Out
    track.style.transition = "opacity 0.3s ease, transform 0.3s ease";
    track.style.opacity = "0";
    track.style.transform = `translateX(${direction * 10}px)`;

    setTimeout(() => {
      const t = data[index];

      // Update HTML to match the specific design
      track.innerHTML = `
        <h3 class="text-3xl md:text-5xl font-medium leading-[1.2] mb-8 text-black tracking-tight">
          ${t.title}
        </h3>

        <p class="text-lg text-slate-500 mb-12 leading-relaxed max-w-lg">
          ${t.text}
        </p>

        <div class="flex items-center gap-4">
          <img src="${t.avatar}" alt="${t.name}" class="w-14 h-14 rounded-full object-cover" />
          <div>
            <div class="flex items-center gap-2">
              <span class="text-sm font-semibold text-slate-500">${t.rating}</span>
              <div class="flex text-[#FFC107] text-xs">★★★★★</div>
            </div>
            <p class="text-[#FFC107] font-medium text-sm mt-0.5">${t.name}</p>
          </div>
        </div>
      `;

      // Fade In
      track.style.opacity = "1";
      track.style.transform = "translateX(0)";
    }, 300);
  }

  if (next && prev && track) {
    next.onclick = () => {
      index = (index + 1) % data.length;
      render(1);
    };

    prev.onclick = () => {
      index = (index - 1 + data.length) % data.length;
      render(-1);
    };
  }
})();