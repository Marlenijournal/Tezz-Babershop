// ===== testimonials.js — Testimonials Section =====
import { getLang, t } from './i18n.js';

const txt = {
    label: { id: 'Testimoni', en: 'Testimonials' },
    title: { id: 'Apa Kata Mereka?', en: 'What They Say?' },
    desc: {
        id: 'Kepuasan pelanggan adalah prioritas utama kami.',
        en: 'Customer satisfaction is our top priority.'
    },
};

const testimonials = [
    {
        name: 'Andi Pratama',
        role: { id: 'Pelanggan Setia', en: 'Loyal Customer' },
        stars: 5,
        text: {
            id: 'Selalu puas potong di Tezz! Barbernya ramah, hasilnya selalu on point. Tempatnya juga nyaman banget, vibes-nya dapet.',
            en: 'Always satisfied with Tezz! The barbers are friendly, results are always on point. The place is super comfortable, great vibes.'
        },
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'
    },
    {
        name: 'Rizky Fauzan',
        role: { id: 'Pelanggan Premium', en: 'Premium Customer' },
        stars: 5,
        text: {
            id: 'Texture perm di sini mantap! Worth the price, hasilnya natural dan tahan lama. Bakal balik terus deh.',
            en: 'Texture perm here is amazing! Worth the price, results are natural and long-lasting. Will definitely come back.'
        },
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'
    },
    {
        name: 'Dimas Arya',
        role: { id: 'Pelanggan Baru', en: 'New Customer' },
        stars: 5,
        text: {
            id: 'Pertama kali potong di sini dan langsung cocok. Konsultasi gayanya detail banget, barbernya paham banget mau aku gimana.',
            en: 'First time here and instantly loved it. The style consultation was very detailed, the barber understood exactly what I wanted.'
        },
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80'
    },
    {
        name: 'Kevin Wijaya',
        role: { id: 'Pelanggan Setia', en: 'Loyal Customer' },
        stars: 4,
        text: {
            id: 'Hair coloring di Tezz hasilnya bagus banget. Warnanya merata dan tahan lama. Prosesnya juga cepat dan profesional.',
            en: 'Hair coloring at Tezz gives amazing results. Color is even and long-lasting. The process is also fast and professional.'
        },
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80'
    },
    {
        name: 'Bayu Satria',
        role: { id: 'Pelanggan VIP', en: 'VIP Customer' },
        stars: 5,
        text: {
            id: 'Signature VIP nya luar biasa! Dari potong, styling, sampai hot towel semua premium. Tempat ini recommended banget.',
            en: 'The Signature VIP is outstanding! From cut, styling, to hot towel — everything is premium. Highly recommended.'
        },
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80'
    },
    {
        name: 'Fajar Nugroho',
        role: { id: 'Pelanggan Reguler', en: 'Regular Customer' },
        stars: 5,
        text: {
            id: 'Comma hair yang aku mau ternyata bisa di kerjain di sini. Hasilnya mirip banget sama referensi yang aku kasih. Top!',
            en: 'They nailed the comma hair I wanted. The result looks exactly like the reference I showed them. Top notch!'
        },
        avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&q=80'
    }
];

export function initTestimonials() {
    render();
    window.addEventListener('langChange', render);
}

function renderStars(count) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        stars += i < count
            ? '<svg class="w-4 h-4 text-[#d4a853]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>'
            : '<svg class="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';
    }
    return stars;
}

function render() {
    const section = document.getElementById('testimonials');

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

      <!-- Testimonial Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${testimonials.map((item, i) => `
          <div class="reveal stagger-${(i % 6) + 1} testimonial-card bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6">
            <!-- Stars -->
            <div class="flex gap-1 mb-4">
              ${renderStars(item.stars)}
            </div>
            
            <!-- Quote -->
            <p class="text-gray-300 text-sm leading-relaxed mb-6 italic">"${t(item.text)}"</p>
            
            <!-- Author -->
            <div class="flex items-center gap-3 pt-4 border-t border-[#2a2a2a]">
              <img src="${item.avatar}" alt="${item.name}" 
                   class="w-12 h-12 rounded-full object-cover border-2 border-[#d4a853]/30" />
              <div>
                <p class="font-bold text-white text-sm font-['Outfit']">${item.name}</p>
                <p class="text-[#d4a853] text-xs">${t(item.role)}</p>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
