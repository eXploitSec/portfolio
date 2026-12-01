document.addEventListener('DOMContentLoaded', () => {
  const discordJoinBtn = document.getElementById('discordJoinBtn');
  if (discordJoinBtn) {
    discordJoinBtn.addEventListener('click', () => {
      discordJoinBtn.style.transform = 'scale(0.98)';
      setTimeout(() => {
        discordJoinBtn.style.transform = '';
      }, 150);
    });
  }
});
