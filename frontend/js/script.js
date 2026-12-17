document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  
  if (!slides.length || !prevBtn || !nextBtn) return;

  let index = 0;
  let interval;

  function showSlide(i) {
    slides.forEach(s => s.classList.remove("active"));
    slides[i].classList.add("active");
    index = i;
  }

  function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
  }

  function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  }

  nextBtn.addEventListener("click", () => { nextSlide(); resetInterval(); });
  prevBtn.addEventListener("click", () => { prevSlide(); resetInterval(); });

  function startInterval() { interval = setInterval(nextSlide, 5000); }
  function resetInterval() { clearInterval(interval); startInterval(); }

  startInterval();
});