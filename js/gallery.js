// ===== gallery.js — Gallery Section with Lightbox =====
import { getLang, t } from './i18n.js';

const txt = {
    label: { id: 'Galeri', en: 'Gallery' },
    title: { id: 'Hasil Karya Kami', en: 'Our Works' },
    desc: {
        id: 'Lihat transformasi gaya rambut dari pelanggan kami.',
        en: 'See hairstyle transformations from our customers.'
    },
};

const galleryImages = [
    {
        src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80',
        alt: { id: 'Fade Haircut', en: 'Fade Haircut' }
    },
    {
        src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80',
        alt: { id: 'Premium Cut', en: 'Premium Cut' }
    },
    {
        src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80',
        alt: { id: 'Classic Style', en: 'Classic Style' }
    },
    {
        src: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&q=80',
        alt: { id: 'Hair Coloring', en: 'Hair Coloring' }
    },
    {
        src: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80',
        alt: { id: 'Modern Styling', en: 'Modern Styling' }
    },
    {
        src: 'https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=600&q=80',
        alt: { id: 'Texture Perm', en: 'Texture Perm' }
    },
    {
        src: './img/FacialTreatment.jpg',
        alt: { id: 'Beard Trim', en: 'Beard Trim' }
    },
    {
        src: './img/VIP.jpg',
        alt: { id: 'VIP Experience', en: 'VIP Experience' }
    }
];

export function initGallery() {
    render();
    window.addEventListener('langChange', render);
}

function openLightbox(src, alt) {
    const overlay = document.getElementById('lightbox-overlay');
    const img = overlay.querySelector('img');
    img.src = src;
    img.alt = alt;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const overlay = document.getElementById('lightbox-overlay');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

function render() {
    const section = document.getElementById('gallery');

    section.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-12 reveal">
        <p class="text-[#d4a853] tracking-[0.2em] text-sm font-semibold uppercase mb-3 font-['Outfit']">
          ─── ${t(txt.label)} ───
        </p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-tight mb-4 font-['Outfit']">
          ${t(txt.title)}
        </h2>
        <p class="text-gray-400 max-w-xl mx-auto">${t(txt.desc)}</p>
      </div>

      <!-- Gallery Grid -->
      <div class="gallery-grid reveal">
        ${galleryImages.map((img, i) => `
          <div class="gallery-item stagger-${(i % 6) + 1}" data-gallery-idx="${i}">
            <img src="${img.src}" alt="${t(img.alt)}" loading="lazy" />
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Lightbox Overlay -->
    <div id="lightbox-overlay" class="lightbox-overlay">
      <span class="lightbox-close" id="lightbox-close">&times;</span>
      <img src="" alt="" />
    </div>
  `;

    // Bind events
    section.querySelectorAll('[data-gallery-idx]').forEach(item => {
        item.addEventListener('click', () => {
            const idx = parseInt(item.dataset.galleryIdx);
            const img = galleryImages[idx];
            openLightbox(img.src.replace('w=600', 'w=1200'), t(img.alt));
        });
    });

    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-overlay')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeLightbox();
    });

    // ESC key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });
}
