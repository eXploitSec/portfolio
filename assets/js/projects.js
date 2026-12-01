
document.addEventListener('DOMContentLoaded', () => {
  const progressWrapper = document.querySelector('.progress-wrapper');
  if (!progressWrapper) return;
  const targetProgress = parseInt(progressWrapper.getAttribute('data-progress'), 10) || 0;
  const circularBar = document.getElementById('circularBar');
  const progressPercent = document.getElementById('progressPercent');
  const radius = circularBar.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  circularBar.style.strokeDasharray = circumference;
  
  function setProgress(percent) {
    const offset = circumference - (percent / 100) * circumference;
    circularBar.style.strokeDashoffset = offset;
    progressPercent.textContent = `${percent}%`;
  }

  let animated = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        let current = 0;
        const interval = setInterval(() => {
          if (current <= targetProgress) {
            setProgress(current);
            current++;
          } else {
            clearInterval(interval);
          }
        }, 15);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(progressWrapper);
});
