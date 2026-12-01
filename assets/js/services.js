document.addEventListener('DOMContentLoaded', () => {
  const discordJoinBtn = document.getElementById('discordJoinBtn');
  if (!discordJoinBtn) return;

  discordJoinBtn.addEventListener('pointerdown', () => {
    discordJoinBtn.classList.add('is-pressed');
  });

  ['pointerup', 'pointerleave', 'blur'].forEach((eventName) => {
    discordJoinBtn.addEventListener(eventName, () => {
      discordJoinBtn.classList.remove('is-pressed');
    });
  });
});
