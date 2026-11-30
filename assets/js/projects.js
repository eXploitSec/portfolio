
document.addEventListener('DOMContentLoaded', () => {
  const progressWrapper = document.querySelector('.progress-wrapper');
  const progressBar = document.getElementById('progressBar');
  const progressPercent = document.getElementById('progressPercent');

  if (!progressWrapper || !progressBar || !progressPercent) return;

  const target = parseInt(progressWrapper.getAttribute('data-progress'), 10) || 87;

  progressBar.style.width = '0%';
  progressPercent.textContent = '0%';

  setTimeout(() => {
    progressBar.style.width = `${target}%`;

    let current = 0;
    const duration = 1000;
    const stepTime = Math.max(Math.floor(duration / target), 12);

    const timer = setInterval(() => {
      current += 1;
      progressPercent.textContent = `${current}%`;
      if (current >= target) {
        progressPercent.textContent = `${target}%`;
        clearInterval(timer);
      }
    }, stepTime);
  }, 200);
});
