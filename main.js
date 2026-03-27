// ===== SERVICE CHIPS =====
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
    chip.classList.add('selected');
    document.getElementById('service').value = chip.dataset.val;
  });
});

// ===== EMAILJS =====
emailjs.init({ publicKey: "ImA6Ng67udlkLJKIU" });

// ===== VIDEO DATA =====
const videos = [
  { file: 'Videos/SeQr v2.mp4',                           title: 'SeQr V2',          tag: 'Brand Film' },
  { file: 'Videos/SeQr PET TAG.mp4',                      title: 'SeQr Pet Tag',     tag: 'Product Ad' },
  { file: 'Videos/KEY-TAGS.mp4',                          title: 'Key Tags',         tag: 'Product Ad' },
  { file: 'Videos/KIDS-TAGS-SCRIPT.mp4',                  title: 'Kids Tags',        tag: 'Script Ad' },
  { file: 'Videos/Deluxe-Box.mp4',                        title: 'Deluxe Box',       tag: 'Packaging' },
  { file: 'Videos/Diagnosis.mp4',                         title: 'Diagnosis',        tag: 'Healthcare' },
  { file: 'Videos/Diet.mp4',                              title: 'Diet',             tag: 'Lifestyle' },
  { file: 'Videos/Jaipur-Marathon.mp4',                   title: 'Jaipur Marathon',  tag: 'Event' },
  { file: 'Videos/Mist-spray-1.mp4',                      title: 'Mist Spray',       tag: 'Product Ad' },
  { file: 'Videos/Oud-Oil.mp4',                           title: 'Oud Oil',          tag: 'Luxury' },
  { file: 'Videos/SEQR STICKER SCRIPT- ACCESSORIES.mp4',  title: 'SeQr Sticker',     tag: 'Accessories' },
  { file: 'Videos/20250218_LOOPxYE_Script01.mp4',         title: 'Loop Script 01',   tag: 'Motion' },
  { file: 'Videos/20250218_LOOPxYE_Script02.mp4',         title: 'Loop Script 02',   tag: 'Motion' },
  { file: 'Videos/20250218_LOOPxYE_Script-03.mp4',        title: 'Loop Script 03',   tag: 'Motion' },
];

// ===== WORK OVERLAY DATA =====
const workData = {
  thumbnails: {
    title: 'Thumbnail <em>Designs</em>',
    desc: 'Eye-catching thumbnails that boost engagement and drive clicks for YouTubers, streamers, and content creators.',
    items: [
      { img: 'images/Thumbnails/wixagency_front_view_floating_one_3D_element_of_heart_icon_in_s_dd17aaf2-92d9-4274-8bae-44.avif', label: 'Thumbnail 1' },
      { img: 'images/Thumbnails/wixagency_front_view_floating_one_3D_element_of_heart_icon_in_s_dd17aaf2-92d9-4274-8bae-44 (1).avif', label: 'Thumbnail 2' },
      { img: 'images/Thumbnails/wixagency_front_view_floating_one_3D_element_of_heart_icon_in_s_dd17aaf2-92d9-4274-8bae-44 (2).avif', label: 'Thumbnail 3' },
      { img: 'images/Thumbnails/wixagency_front_view_floating_one_3D_element_of_heart_icon_in_s_dd17aaf2-92d9-4274-8bae-44 (3).avif', label: 'Thumbnail 4' },
    ]
  },
  logos: {
    title: 'Logo <em>Designs</em>',
    desc: 'Unique and impactful logos that define your brand identity and resonate with your target audience.',
    items: [
      { img: 'images/Logo.avif', label: 'Logo Design' },
      { img: 'images/Mainlogo.jpeg', label: 'Arham Studio Logo' },
    ]
  },
  wedding: {
    title: 'Wedding <em>Invites</em>',
    desc: 'Exquisite custom wedding invitations that capture the essence of your love story.',
    items: [
      { img: 'images/Weddinginvitation.avif', label: 'Wedding Invitation' },
    ]
  },
  banners: {
    title: 'Banner <em>Designs</em>',
    desc: 'Stunning custom banners that capture your brand essence with creativity and precision.',
    items: [
      { img: 'images/Banners.avif', label: 'Banner Design' },
      { img: 'images/about-bg.jpg', label: 'About Banner' },
    ]
  },
  packaging: {
    title: 'Packaging <em>Design</em>',
    desc: 'Creativity meets functionality to create unforgettable packaging experiences that tell your brand story.',
    items: [
      { img: 'images/packaging.jpg', label: 'Packaging Design' },
    ]
  },
};

// ===== BUILD VIDEO GRID =====
const videoGrid = document.getElementById('videoGrid');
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
  card.addEventListener('mouseenter', () => vid.play().catch(() => {}));
  card.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
  card.addEventListener('click', () => openVideoLightbox(v));
  videoGrid.appendChild(card);
});

// ===== VIDEO LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lbVideo  = document.getElementById('lbVideo');
const lbTitle  = document.getElementById('lbTitle');
const lbTag    = document.getElementById('lbTag');
document.getElementById('lbClose').addEventListener('click', closeVideoLb);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeVideoLb(); });

function openVideoLightbox(v) {
  lbVideo.src = v.file;
  lbTitle.textContent = v.title;
  lbTag.textContent = v.tag;
  lbVideo.play().catch(() => {});
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeVideoLb() {
  lbVideo.pause(); lbVideo.src = '';
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

// ===== IMAGE LIGHTBOX =====
const imgLightbox = document.getElementById('imgLightbox');
const lbImg = document.getElementById('lbImg');
document.getElementById('imgLbClose').addEventListener('click', closeImgLb);
imgLightbox.addEventListener('click', e => { if (e.target === imgLightbox) closeImgLb(); });

function openImgLightbox(src) {
  lbImg.src = src;
  imgLightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeImgLb() {
  imgLightbox.classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => { lbImg.src = ''; }, 300);
}

// Attach image lightbox to all clickable image cards
document.querySelectorAll('.tm-card, .ms-card').forEach(card => {
  card.addEventListener('click', () => {
    const src = card.dataset.img || card.querySelector('img')?.src;
    if (src) openImgLightbox(src);
  });
});

// ===== WORK OVERLAY =====
const workOverlay = document.getElementById('workOverlay');
const woTitle = document.getElementById('woTitle');
const woDesc  = document.getElementById('woDesc');
const woGrid  = document.getElementById('woGrid');

document.querySelectorAll('.wcat-card').forEach(card => {
  card.addEventListener('click', () => {
    const cat = card.dataset.category;
    const data = workData[cat];
    if (!data) return;
    woTitle.innerHTML = data.title;
    woDesc.textContent = data.desc;
    woGrid.innerHTML = '';
    data.items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'wo-item';
      el.innerHTML = `<img src="${item.img}" alt="${item.label}"/><div class="tm-overlay"><span>View Full</span></div>`;
      el.addEventListener('click', () => openImgLightbox(item.img));
      woGrid.appendChild(el);
    });
    workOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

document.getElementById('woClose').addEventListener('click', () => {
  workOverlay.classList.remove('open');
  document.body.style.overflow = '';
});

// ===== ESCAPE KEY =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeVideoLb();
    closeImgLb();
    workOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  const btn = this.querySelector('.submit-btn');
  const btnText = btn.querySelector('.btn-text');
  btn.disabled = true;
  btnText.textContent = 'Sending...';
  status.textContent = '';

  emailjs.sendForm('service_zo9n7en', 'template_zwig4la', this)
    .then(() => {
      status.textContent = "Message sent! We'll get back to you soon.";
      status.style.color = '#1f2f98';
      this.reset();
    })
    .catch(err => {
      status.textContent = 'Something went wrong. Please try again.';
      status.style.color = '#e74c3c';
      console.error(err);
    })
    .finally(() => {
      btnText.textContent = 'Send Message';
      btn.disabled = false;
    });
});

// ===== STAGGERED VIDEO CARD REVEAL =====
const vcObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      vcObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.video-card').forEach(c => vcObserver.observe(c));
