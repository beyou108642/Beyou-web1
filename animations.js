export function initRevealObserver() {
  const revealItems = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

export function initCounters() {
  const counters = document.querySelectorAll(".counter");
  let hasRun = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || hasRun) return;
        hasRun = true;
        counters.forEach((counter) => animateCounter(counter));
      });
    },
    { threshold: 0.6 }
  );

  const statSection = document.querySelector(".stats-grid");
  if (statSection) observer.observe(statSection);
}

function animateCounter(el) {
  const target = Number(el.dataset.target || 0);
  const duration = 1800;
  const startAt = performance.now();

  function tick(now) {
    const progress = Math.min((now - startAt) / duration, 1);
    el.textContent = Math.floor(progress * target).toString();
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}
