// ===== CATEGORY TABS =====
const tabs = document.querySelectorAll('.cat-tab');
const sections = document.querySelectorAll('.work-section');

function activateTab(targetId) {
  tabs.forEach(t => t.classList.toggle('active', t.dataset.target === targetId));
  sections.forEach(s => {
    const isActive = s.id === targetId;
    s.classList.toggle('active', isActive);
    if (isActive) {
      // re-trigger reveal for newly shown items
      s.querySelectorAll('.reveal').forEach((el, i) => {
        el.classList.remove('visible');
        setTimeout(() => el.classList.add('visible'), i * 100 + 50);
      });
    }
  });
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => activateTab(tab.dataset.target));
});

// Check URL hash on load
const hash = window.location.hash.replace('#', '');
if (hash && document.getElementById(hash)) {
  activateTab(hash);
} else {
  // trigger reveal for default active section
  document.querySelectorAll('#thumbnails .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 100 + 200);
  });
}

// ===== IMAGE LIGHTBOX =====
const imgLightbox = document.getElementById('imgLightbox');
const lbImg = document.getElementById('lbImg');
const imgLbClose = document.getElementById('imgLbClose');

document.querySelectorAll('.thumb-card, .logo-card, .wedding-card, .banner-card').forEach(card => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    if (img) {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      imgLightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });
});

imgLbClose.addEventListener('click', closeImgLb);
imgLightbox.addEventListener('click', e => { if (e.target === imgLightbox) closeImgLb(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeImgLb(); });

function closeImgLb() {
  imgLightbox.classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => { lbImg.src = ''; }, 300);
}
