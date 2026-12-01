document.addEventListener('DOMContentLoaded', () => {
  const progressWrapper = document.querySelector('.progress-wrapper');
  const circularBar = document.getElementById('circularBar');
  const progressPercent = document.getElementById('progressPercent');
  if (!progressWrapper || !circularBar || !progressPercent) return;

  const rawProgress = Number.parseInt(progressWrapper.dataset.progress, 10);
  const targetProgress = Number.isFinite(rawProgress)
    ? Math.min(100, Math.max(0, rawProgress))
    : 0;
  const radius = circularBar.r.baseVal.value || 50;
  const circumference = 2 * Math.PI * radius;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  circularBar.style.strokeDasharray = `${circumference}`;
  circularBar.style.strokeDashoffset = `${circumference}`;

  const renderProgress = (value) => {
    const progress = Math.min(100, Math.max(0, value));
    circularBar.style.strokeDashoffset = `${circumference * (1 - progress / 100)}`;
    progressPercent.textContent = `${Math.round(progress)}%`;
  };

  let started = false;
  const animateProgress = () => {
    if (started) return;
    started = true;

    if (reducedMotion) {
      renderProgress(targetProgress);
      return;
    }

    const duration = 1900;
    const start = performance.now();

    const frame = (now) => {
      const ratio = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 4);
      renderProgress(targetProgress * eased);
      if (ratio < 1) requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  };

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        animateProgress();
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(progressWrapper);
  } else {
    animateProgress();
  }
});
