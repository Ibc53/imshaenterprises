const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

if (toggle && navigation) {
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
    toggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  });
  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
      toggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});


// Load optional artwork after it is uploaded to the assets folder.
// The existing image in src remains visible as a fallback until the target file exists.
document.querySelectorAll('img[data-asset-src]').forEach((image) => {
  const target = image.getAttribute('data-asset-src');
  if (!target) return;

  const probe = new Image();
  probe.onload = () => {
    image.src = target;
    image.classList.add('asset-image-loaded');
  };
  probe.onerror = () => {
    image.classList.add('asset-image-pending');
  };
  probe.src = target;
});
