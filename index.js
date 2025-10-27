function setupHoverDelay(selectors, delay = 400) {
  const parents = document.querySelectorAll(selectors);
  parents.forEach(parent => {
    let hideTimeout;

    parent.addEventListener('mouseenter', () => {
      clearTimeout(hideTimeout);
      parent.classList.add('active');
    });

    parent.addEventListener('mouseleave', () => {
      hideTimeout = setTimeout(() => {
        parent.classList.remove('active');
      }, delay);
    });
  });
}

// Handles both .hamburger and .calender
setupHoverDelay('.hamburger, .calendar', 50);

