const filterButtons = document.querySelectorAll('.filter-btn');
const eventCards = document.querySelectorAll('.event-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');

    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    eventCards.forEach((card) => {
      const divisions = card.getAttribute('data-division') || '';
      const shouldShow = filter === 'all' || divisions.includes(filter);
      card.classList.toggle('hidden', !shouldShow);
    });
  });
});

eventCards.forEach((card) => {
  const navigateToCard = (event) => {
    if (event.target.closest('a, button')) {
      return;
    }

    const href = card.getAttribute('data-href');
    if (href) {
      window.location.href = href;
    }
  };

  card.addEventListener('click', navigateToCard);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      navigateToCard(event);
    }
  });
});
