/* ======================================================
   1. TOAST NOTIFICATION HELPER
====================================================== */
function showToast(message, iconClass = 'bx-check-circle') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-item';
  toast.innerHTML = `<i class='bx ${iconClass}'></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 320);
  }, 2800);
}

/* ======================================================
   2. INTRO ANIMATION (COUTURE & SMOOTH)
====================================================== */
window.addEventListener("load", () => {
  const intro = document.getElementById("intro");
  const website = document.getElementById("website");

  setTimeout(() => {
    if (intro) intro.classList.add("start");
  }, 100);

  setTimeout(() => {
    if (intro) intro.classList.add("hide");
  }, 2000);

  setTimeout(() => {
    if (website) website.classList.add("show");
    initScrollAnimations();
    initCounters();
  }, 2200);

  setTimeout(() => {
    if (intro) intro.remove();
  }, 2950);
});

/* ======================================================
   3. DARK / LIGHT THEME TOGGLE
====================================================== */
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('devi-portfolio-theme');

if (savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  if (themeToggle) themeToggle.innerHTML = "<i class='bx bx-sun'></i>";
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('devi-portfolio-theme', next);
    themeToggle.innerHTML = next === 'dark' ? "<i class='bx bx-sun'></i>" : "<i class='bx bx-moon'></i>";
    showToast(next === 'dark' ? 'Mode Velvet Espresso Aktif' : 'Mode Warm Silk Aktif', next === 'dark' ? 'bx-moon' : 'bx-sun');
  });
}

/* ======================================================
   4. CURSOR GLOW, TRAILING RING, 3D TILT & MAGNETIC BUTTONS
====================================================== */
const cursorGlow = document.getElementById("cursorGlow");
const cursorRing = document.getElementById("cursorRing");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && cursorRing) {
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursorGlow) {
      cursorGlow.style.left = `${mouseX}px`;
      cursorGlow.style.top = `${mouseY}px`;
    }
    cursorRing.classList.add("active");
  });

  function animateCursorRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    const size = cursorRing.offsetWidth / 2;
    cursorRing.style.transform = `translate3d(${ringX - size}px, ${ringY - size}px, 0)`;
    requestAnimationFrame(animateCursorRing);
  }
  animateCursorRing();

  const hoverTargets = document.querySelectorAll("a, button, .sertifikat-box, .insta-card, .filter-btn");
  hoverTargets.forEach(el => {
    el.addEventListener("mouseenter", () => cursorRing.classList.add("hovered"));
    el.addEventListener("mouseleave", () => cursorRing.classList.remove("hovered"));
  });
}

/* Spotlight Hover Effect */
document.querySelectorAll('.spotlight-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });
});

/* 3D Perspective Tilt Effect */
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4.5;
      const rotateY = ((x - centerX) / centerX) * 4.5;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* Magnetic Buttons */
document.querySelectorAll('.magnetic-btn').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

/* ======================================================
   5. TYPED EFFECT (ANIMASI MENGETIK)
====================================================== */
if (document.querySelector('.text') && typeof Typed !== 'undefined') {
  new Typed('.text', {
    strings: [
      'Informatics Student',
      'Web Developer',
      'Graphic Designer',
      'Student at Satya Terra Bhinneka University'
    ],
    typeSpeed: 60,
    backSpeed: 38,
    backDelay: 1200,
    loop: true
  });
}

/* ======================================================
   6. NAVBAR STICKY, PROGRESS BAR & MOBILE HAMBURGER MENU
====================================================== */
const header = document.getElementById('header');
const scrollProgressBar = document.getElementById('scrollProgressBar');
const backToTop = document.getElementById('backToTop');
const menuIcon = document.getElementById('menu-icon');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('header nav a');
const sections = document.querySelectorAll('section');

if (menuIcon && navbar) {
  menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('open');
    const icon = menuIcon.querySelector('i');
    if (icon) {
      icon.classList.toggle('bx-menu');
      icon.classList.toggle('bx-x');
    }
  });
}

function handleScrollEffects() {
  const scrollY = window.scrollY;

  if (header) {
    header.classList.toggle('scrolled', scrollY > 40);
  }

  if (scrollProgressBar) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolledPercent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    scrollProgressBar.style.width = `${scrolledPercent}%`;
  }

  if (backToTop) {
    backToTop.classList.toggle('show', scrollY > 500);
  }

  let currentId = '';
  sections.forEach(section => {
    const top = section.offsetTop - 200;
    const bottom = top + section.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      currentId = section.id;
    }
  });

  navLinks.forEach(link => {
    const targetId = link.getAttribute('href').slice(1);
    link.classList.toggle('active', targetId === currentId);
  });

  updateEducationTimeline();
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navbar) navbar.classList.remove('open');
    const icon = menuIcon ? menuIcon.querySelector('i') : null;
    if (icon) {
      icon.classList.add('bx-menu');
      icon.classList.remove('bx-x');
    }
  });
});

window.addEventListener('scroll', handleScrollEffects);

/* ======================================================
   7. ANIMASI TIMELINE PENDIDIKAN, COUNTER & SCROLL REVEAL
====================================================== */
function updateEducationTimeline() {
  const timeline = document.getElementById('eduTimeline');
  const progressLine = document.getElementById('timelineProgress');
  if (!timeline || !progressLine) return;

  const rect = timeline.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  const startTrigger = windowHeight * 0.75;
  const totalHeight = rect.height;
  const scrolled = startTrigger - rect.top;
  const percentage = Math.max(0, Math.min(100, (scrolled / totalHeight) * 100));

  progressLine.style.height = `${percentage}%`;
}

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -30px 0px"
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('education-item')) {
          entry.target.classList.add('in-view');
        } else {
          entry.target.classList.add('visible');
        }
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-card, .education-item')
    .forEach((el, index) => {
      if (el.classList.contains('reveal-card')) {
        el.style.transitionDelay = `${(index % 4) * 0.06}s`;
      }
      revealObserver.observe(el);
    });

  handleScrollEffects();
}

function initCounters() {
  const counters = document.querySelectorAll('.counter-num');
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target') || el.textContent, 10);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 28));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = current;
        }
      }, 35);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));
}

/* ======================================================
   8. FILTER KATEGORI PROJECT & SEARCH SERTIFIKAT
====================================================== */
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.insta-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filterValue = button.getAttribute('data-filter');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filterValue === 'all' || category === filterValue) {
        card.classList.remove('hidden-card');
        card.classList.add('visible');
      } else {
        card.classList.add('hidden-card');
      }
    });
  });
});

const certSearch = document.getElementById('certSearch');
const certCount = document.getElementById('certCount');
const certBoxes = document.querySelectorAll('.sertifikat-box');

if (certSearch) {
  certSearch.addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase().trim();
    let visibleCount = 0;

    certBoxes.forEach(box => {
      const title = box.querySelector('.sertifikat-title')?.textContent.toLowerCase() || '';
      if (title.includes(keyword)) {
        box.classList.remove('hidden-cert');
        box.classList.add('visible');
        visibleCount++;
      } else {
        box.classList.add('hidden-cert');
      }
    });

    if (certCount) {
      certCount.textContent = `Menampilkan ${visibleCount} Sertifikat`;
    }
  });
}

/* ======================================================
   9. MODAL CV, GALLERY LIGHTBOX WITH SLIDES, HEART & SHARE
====================================================== */
function openCvModal() {
  const modal = document.getElementById('cvModal');
  if (modal) modal.style.display = 'flex';
}
function closeCvModal() {
  const modal = document.getElementById('cvModal');
  if (modal) modal.style.display = 'none';
}
function closeCvOutside(event) {
  if (event.target.id === 'cvModal') {
    closeCvModal();
  }
}

let activeGalleryList = [];
let activeGalleryIndex = 0;

function openGalleryItem(triggerEl) {
  const card = triggerEl.closest('.insta-card, .sertifikat-box');
  if (!card) return;

  const isProject = card.classList.contains('insta-card');
  const selector = isProject ? '.insta-card:not(.hidden-card)' : '.sertifikat-box:not(.hidden-cert)';
  activeGalleryList = Array.from(document.querySelectorAll(selector));
  activeGalleryIndex = Math.max(0, activeGalleryList.indexOf(card));

  renderLightboxSlide();
  const modal = document.getElementById('lightboxModal');
  if (modal) modal.style.display = 'flex';
}

function renderLightboxSlide() {
  const card = activeGalleryList[activeGalleryIndex];
  if (!card) return;

  const img = document.getElementById('lightboxImg');
  const titleEl = document.getElementById('lightboxTitle');
  const badgeEl = document.getElementById('lightboxBadge');
  const counterEl = document.getElementById('lightboxCounter');
  const linkEl = document.getElementById('lightboxLink');

  const src = card.getAttribute('data-src') || '';
  const title = card.getAttribute('data-title') || 'Karya & Sertifikat';
  const badge = card.getAttribute('data-badge') || 'Showcase';
  const liveUrl = card.getAttribute('data-url') || '';

  if (img) {
    img.style.opacity = '0.35';
    img.src = src;
    img.onload = () => {
      img.style.opacity = '1';
    };
  }
  if (titleEl) titleEl.textContent = title;
  if (badgeEl) badgeEl.textContent = badge;
  if (counterEl) counterEl.textContent = `${activeGalleryIndex + 1} / ${activeGalleryList.length}`;
  if (linkEl) {
    if (liveUrl) {
      linkEl.href = liveUrl;
      linkEl.style.display = 'inline-flex';
    } else {
      linkEl.style.display = 'none';
    }
  }
}

function navigateGallery(direction) {
  if (!activeGalleryList.length) return;
  activeGalleryIndex = (activeGalleryIndex + direction + activeGalleryList.length) % activeGalleryList.length;
  renderLightboxSlide();
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  if (modal) modal.style.display = 'none';
}

function closeLightboxOutside(event) {
  if (event.target.id === 'lightboxModal') {
    closeLightbox();
  }
}

document.addEventListener('keydown', (e) => {
  const lightbox = document.getElementById('lightboxModal');
  const isLightboxOpen = lightbox && lightbox.style.display === 'flex';

  if (e.key === 'Escape') {
    closeCvModal();
    closeLightbox();
  } else if (isLightboxOpen && e.key === 'ArrowRight') {
    navigateGallery(1);
  } else if (isLightboxOpen && e.key === 'ArrowLeft') {
    navigateGallery(-1);
  }
});

function triggerHeartBurst(wrapper) {
  const heart = wrapper.querySelector('.heart-burst');
  const card = wrapper.closest('.insta-card');
  const likeBtn = card ? card.querySelector('.like-btn') : null;

  if (heart) {
    heart.classList.remove('animate');
    void heart.offsetWidth;
    heart.classList.add('animate');
  }
  if (likeBtn && !likeBtn.classList.contains('liked')) {
    likeBtn.classList.add('liked', 'bxs-heart');
    likeBtn.classList.remove('bx-heart');
  }
}

document.querySelectorAll('.like-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('liked');
    btn.classList.toggle('bx-heart');
    btn.classList.toggle('bxs-heart');
  });
});

document.querySelectorAll('.save-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const isSaved = btn.classList.toggle('saved');
    btn.classList.toggle('bx-bookmark');
    btn.classList.toggle('bxs-bookmark');
    showToast(isSaved ? 'Karya disimpan ke bookmark!' : 'Dihapus dari bookmark', 'bx-bookmark');
  });
});

document.querySelectorAll('.share-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const customUrl = btn.getAttribute('data-url') || window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(customUrl);
    }
    showToast('Tautan karya berhasil disalin!', 'bx-link');
  });
});

function copyEmail() {
  const email = 'devifadillah419@gmail.com';
  if (navigator.clipboard) {
    navigator.clipboard.writeText(email).then(() => {
      showToast('Email devifadillah419@gmail.com disalin!', 'bx-copy');
    });
  } else {
    showToast('Email: devifadillah419@gmail.com', 'bx-envelope');
  }
}

/* ======================================================
   10. EMAILJS CONTACT FORM (TERHUBUNG KE GMAIL)
====================================================== */
if (typeof emailjs !== 'undefined') {
  emailjs.init("wTrckj_njlioAOZ-M");
}

const btn = document.getElementById('submitBtn');
const commentForm = document.getElementById('commentForm');

if (commentForm && btn) {
  commentForm.addEventListener('submit', function(event) {
    event.preventDefault();

    if (typeof emailjs === 'undefined') {
      showToast('Layanan email offline. Hubungi devifadillah419@gmail.com', 'bx-error-circle');
      return;
    }

    btn.innerHTML = 'Mengirim...';
    btn.disabled = true;

    const serviceID = '101108';
    const templateID = 'template_btcc5th';

    emailjs.sendForm(serviceID, templateID, this)
      .then(() => {
        btn.innerHTML = "Kirim Pesan <i class='bx bx-send'></i>";
        btn.disabled = false;
        showToast('Terima kasih! Pesan kamu sudah terkirim ke email Devi.', 'bx-check-circle');
        this.reset();
      }, (err) => {
        btn.innerHTML = "Kirim Pesan <i class='bx bx-send'></i>";
        btn.disabled = false;
        console.error('EmailJS Error:', err);
        showToast('Pesan gagal terkirim. Silakan salin alamat email di samping.', 'bx-error-circle');
      });
  });
}

/* ======================================================
   11. USIA & TAHUN FOOTER OTOMATIS
====================================================== */
function updateUsia() {
  const tanggalLahir = new Date(2008, 0, 10);
  const sekarang = new Date();
  let usia = sekarang.getFullYear() - tanggalLahir.getFullYear();

  if (
    sekarang.getMonth() < tanggalLahir.getMonth() ||
    (sekarang.getMonth() === tanggalLahir.getMonth() && sekarang.getDate() < tanggalLahir.getDate())
  ) {
    usia--;
  }

  const elemenUsia = document.getElementById("ageNumber");
  if (elemenUsia) {
    elemenUsia.textContent = usia;
    elemenUsia.setAttribute("data-target", usia);
  }

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = sekarang.getFullYear();
  }
}
updateUsia();