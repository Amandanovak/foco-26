function getTimeRemaining(targetDate) {
  const now = new Date().getTime();
  const target = new Date(targetDate).getTime();
  const distance = target - now;

  if (distance < 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, expired: false };
}

function updateCountdowns() {
  const cards = document.querySelectorAll('.goal-card');

  cards.forEach((card, index) => {
    const targetDate = card.getAttribute('data-target');
    const countdownEl = document.getElementById(`countdown${index + 1}`);

    if (!countdownEl) return;

    const time = getTimeRemaining(targetDate);

    if (time.expired) {
      countdownEl.innerHTML = `<div style="grid-column: 1 / -1; color: #00d4ff; font-weight: bold;">🚀 Missão Cumprida!</div>`;
      return;
    }

    countdownEl.querySelector('.days').textContent = String(time.days).padStart(2, '0');
    countdownEl.querySelector('.hours').textContent = String(time.hours).padStart(2, '0');
    countdownEl.querySelector('.minutes').textContent = String(time.minutes).padStart(2, '0');
    countdownEl.querySelector('.seconds').textContent = String(time.seconds).padStart(2, '0');
  });
}

setInterval(updateCountdowns, 1000);
updateCountdowns();