document.addEventListener('DOMContentLoaded', () => {
  const progressWrapper = document.querySelector('.progress-wrapper');
  if (!progressWrapper) return;

  const targetProgress = parseInt(progressWrapper.getAttribute('data-progress'), 10) || 0;
  const circularBar = document.getElementById('circularBar');
  const progressPercent = document.getElementById('progressPercent');
  if (!circularBar || !progressPercent) return;

  const radius = circularBar.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  circularBar.style.strokeDasharray = circumference;

  const setProgress = (percent) => {
    const offset = circumference - (percent / 100) * circumference;
    circularBar.style.strokeDashoffset = offset;
    progressPercent.textContent = `${percent}%`;
  };

  let animated = false;
  const startAnimation = () => {
    if (animated) return;
    animated = true;
    const duration = 1100;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(eased * targetProgress);
      setProgress(currentVal);
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startAnimation();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    observer.observe(progressWrapper);
  } else {
    startAnimation();
  }
});
