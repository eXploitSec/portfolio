
document.addEventListener('DOMContentLoaded', () => {
  const serviceCards = document.querySelectorAll('.service-card, .custom-bot-item');

  serviceCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(12px)';

    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.25s ease, border-color 0.25s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 100 + (index * 60));
  });
});
