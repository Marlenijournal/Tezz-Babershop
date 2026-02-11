// ===== about.js — About Section =====
import { getLang, t } from './i18n.js';

const txt = {
    label: { id: 'Tentang Kami', en: 'About Us' },
    title: { id: 'Lebih Dari Sekadar\nPotong Rambut', en: 'More Than Just\nA Haircut' },
    p1: {
        id: 'Tezz Babershop adalah destinasi grooming premium untuk pria modern yang menghargai penampilan. Dengan pengalaman bertahun-tahun, kami menghadirkan layanan potong rambut, perawatan, dan styling terbaik.',
        en: 'Tezz Babershop is a premium grooming destination for modern men who value their appearance. With years of experience, we deliver the finest haircut, treatment, and styling services.'
    },
    p2: {
        id: 'Setiap barber kami terlatih secara profesional dan selalu mengikuti tren terbaru. Kami percaya bahwa gaya rambut yang tepat dapat meningkatkan kepercayaan diri dan membentuk karakter seorang pria.',
        en: 'Each of our barbers is professionally trained and always keeps up with the latest trends. We believe the right hairstyle can boost confidence and shape a man\'s character.'
    },
    stat1Label: { id: 'Tahun\nPengalaman', en: 'Years\nExperience' },
    stat2Label: { id: 'Pelanggan\nPuas', en: 'Happy\nClients' },
    stat3Label: { id: 'Barber\nProfesional', en: 'Professional\nBarbers' },
};

export function initAbout() {
    render();
    window.addEventListener('langChange', render);
}

function render() {
    const section = document.getElementById('about');
    section.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        <!-- Image Side -->
        <div class="reveal-left relative">
          <div class="relative rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80" 
                 alt="Tezz Babershop Interior" 
                 class="w-full h-[400px] lg:h-[520px] object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>
          <!-- Accent frame -->
          <div class="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#d4a853]/30 rounded-2xl -z-10"></div>
          <!-- Floating stats card -->
          <div class="absolute -bottom-6 -left-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4 shadow-2xl hidden sm:block">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-[#d4a853]/20 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-[#d4a853]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
                </svg>
              </div>
              <div>
                <p class="text-2xl font-black text-[#d4a853] font-['Outfit']">5+</p>
                <p class="text-xs text-gray-400 whitespace-pre-line">${t(txt.stat1Label)}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Text Side -->
        <div class="reveal-right">
          <p class="text-[#d4a853] tracking-[0.2em] text-sm font-semibold uppercase mb-3 font-['Outfit']">
            ─── ${t(txt.label)}
          </p>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-tight mb-6 font-['Outfit'] whitespace-pre-line">
            ${t(txt.title)}
          </h2>
          <div class="section-divider mb-6"></div>
          <p class="text-gray-300 mb-4 leading-relaxed">${t(txt.p1)}</p>
          <p class="text-gray-400 mb-8 leading-relaxed">${t(txt.p2)}</p>

          <!-- Stats Row -->
          <div class="grid grid-cols-3 gap-4">
            <div class="text-center p-4 bg-[#111] rounded-xl border border-[#2a2a2a]">
              <p class="text-3xl font-black text-[#d4a853] font-['Outfit']">5+</p>
              <p class="text-xs text-gray-400 mt-1 whitespace-pre-line">${t(txt.stat1Label)}</p>
            </div>
            <div class="text-center p-4 bg-[#111] rounded-xl border border-[#2a2a2a]">
              <p class="text-3xl font-black text-[#d4a853] font-['Outfit']">2K+</p>
              <p class="text-xs text-gray-400 mt-1 whitespace-pre-line">${t(txt.stat2Label)}</p>
            </div>
            <div class="text-center p-4 bg-[#111] rounded-xl border border-[#2a2a2a]">
              <p class="text-3xl font-black text-[#d4a853] font-['Outfit']">8</p>
              <p class="text-xs text-gray-400 mt-1 whitespace-pre-line">${t(txt.stat3Label)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
