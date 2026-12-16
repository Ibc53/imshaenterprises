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


// Imsha Creamery menu: category accordions and product image lightbox.
document.querySelectorAll('.menu-category').forEach((category) => {
  category.addEventListener('toggle', () => {
    if (!category.open) return;
    document.querySelectorAll('.menu-category').forEach((otherCategory) => {
      if (otherCategory !== category) otherCategory.open = false;
    });
  });
});
const productLightbox = document.querySelector('#product-lightbox');
const productLightboxImage = document.querySelector('#product-lightbox-image');
const productLightboxTitle = document.querySelector('#product-lightbox-title');
document.addEventListener('click', (event) => {
  const productLink = event.target.closest('[data-product-image]');
  if (productLink && productLightbox && productLightboxImage && productLightboxTitle) {
    event.preventDefault();
    const imagePath = productLink.getAttribute('data-product-image');
    const productName = productLink.getAttribute('data-product-name') || 'Product image';
    productLightboxTitle.textContent = productName;
    productLightboxImage.src = imagePath;
    productLightboxImage.alt = productName + ' promotional image';
    if (typeof productLightbox.showModal === 'function') productLightbox.showModal();
    else productLightbox.setAttribute('open', '');
    return;
  }
  if (event.target.closest('[data-lightbox-close]') && productLightbox) productLightbox.close();
});
if (productLightbox) {
  productLightbox.addEventListener('click', (event) => {
    if (event.target === productLightbox) productLightbox.close();
  });
}
