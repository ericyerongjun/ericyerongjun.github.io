const menuButton = document.querySelector('button[aria-controls="primary-links"]');
const menuLinks = document.getElementById('primary-links');
const navigation = menuButton.closest('nav');

function setMenuOpen(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});

menuLinks.addEventListener('click', () => setMenuOpen(false));
for (const eventName of ['click', 'focusin']) {
  document.addEventListener(eventName, (event) => {
    if (!navigation.contains(event.target)) setMenuOpen(false);
  });
}

window.matchMedia('(min-width: 48rem)').addEventListener('change', () => setMenuOpen(false));
navigation.setAttribute('data-collapsible', '');
