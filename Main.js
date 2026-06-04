 // Sticky scroll effect
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Search toggle
  const searchToggle = document.getElementById('searchToggle');
  const searchBar    = document.getElementById('searchBar');
  const searchClose  = document.getElementById('searchClose');
  const searchInput  = document.getElementById('searchInput');

  searchToggle.addEventListener('click', () => {
    searchBar.classList.toggle('active');
    if (searchBar.classList.contains('active')) searchInput.focus();
  });
  searchClose.addEventListener('click', () => searchBar.classList.remove('active'));

  // Mobile menu
  const hamburgerBtn   = document.getElementById('hamburgerBtn');
  const mobileOverlay  = document.getElementById('mobileOverlay');
  const overlayClose   = document.getElementById('overlayClose');

  hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('open');
    mobileOverlay.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  });
  overlayClose.addEventListener('click', () => {
    hamburgerBtn.classList.remove('open');
    mobileOverlay.classList.remove('active');
    document.body.classList.remove('no-scroll');
  });