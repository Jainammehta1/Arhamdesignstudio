const videos = [
  { file: 'Videos/SeQr v2.mp4',                              title: 'SeQr V2',              tag: 'Brand Film' },
  { file: 'Videos/SeQr PET TAG.mp4',                         title: 'SeQr Pet Tag',         tag: 'Product Ad' },
  { file: 'Videos/KEY-TAGS.mp4',                             title: 'Key Tags',             tag: 'Product Ad' },
  { file: 'Videos/KIDS-TAGS-SCRIPT.mp4',                     title: 'Kids Tags',            tag: 'Script Ad' },
  { file: 'Videos/Deluxe-Box.mp4',                           title: 'Deluxe Box',           tag: 'Packaging' },
  { file: 'Videos/Diagnosis.mp4',                            title: 'Diagnosis',            tag: 'Healthcare' },
  { file: 'Videos/Diet.mp4',                                 title: 'Diet',                 tag: 'Lifestyle' },
  { file: 'Videos/Jaipur-Marathon.mp4',                      title: 'Jaipur Marathon',      tag: 'Event' },
  { file: 'Videos/Mist-spray-1.mp4',                         title: 'Mist Spray',           tag: 'Product Ad' },
  { file: 'Videos/Oud-Oil.mp4',                              title: 'Oud Oil',              tag: 'Luxury' },
  { file: 'Videos/SEQR STICKER SCRIPT- ACCESSORIES.mp4',     title: 'SeQr Sticker',         tag: 'Accessories' },
  { file: 'Videos/20250218_LOOPxYE_Script01.mp4',            title: 'Loop Script 01',       tag: 'Motion' },
  { file: 'Videos/20250218_LOOPxYE_Script02.mp4',            title: 'Loop Script 02',       tag: 'Motion' },
  { file: 'Videos/20250218_LOOPxYE_Script-03.mp4',           title: 'Loop Script 03',       tag: 'Motion' },
];

const videoGrid = document.getElementById('videoGrid');
const lightbox   = document.getElementById('lightbox');
const lbVideo    = document.getElementById('lbVideo');
const lbTitle    = document.getElementById('lbTitle');
const lbTag      = document.getElementById('lbTag');
const lbClose    = document.getElementById('lbClose');

videos.forEach((v, i) => {
  const card = document.createElement('div');
  card.className = 'video-card reveal';
  card.innerHTML = `
    <div class="video-thumb-wrap">
      <video src="${v.file}" muted loop playsinline preload="metadata"></video>
      <div class="play-btn">
        <div class="play-btn-circle">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </div>
    </div>
    <div class="video-info">
      <h4>${v.title}</h4>
      <span class="video-tag">${v.tag}</span>
    </div>
  `;

  const vid = card.querySelector('video');

  // Hover preview
  card.addEventListener('mouseenter', () => { vid.play().catch(() => {}); });
  card.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });

  // Click to open lightbox
  card.addEventListener('click', () => openLightbox(v));

  videoGrid.appendChild(card);
});

// Staggered reveal via IntersectionObserver
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), idx * 80);
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.video-card').forEach(c => cardObserver.observe(c));

// ===== LIGHTBOX =====
function openLightbox(v) {
  lbVideo.src = v.file;
  lbTitle.textContent = v.title;
  lbTag.textContent = v.tag;
  lbVideo.play().catch(() => {});
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

function closeLightbox() {
  lbVideo.pause();
  lbVideo.src = '';
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}
