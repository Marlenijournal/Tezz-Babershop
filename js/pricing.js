// ===== pricing.js — Pricing Section =====
import { getLang, t } from './i18n.js';

const txt = {
  label: { id: 'Harga', en: 'Pricing' },
  title: { id: 'Harga Terjangkau\nKualitas Premium', en: 'Affordable Price\nPremium Quality' },
  desc: {
    id: 'Investasi terbaik untuk penampilan terbaikmu.',
    en: 'The best investment for your best look.'
  },
  startFrom: { id: 'Mulai Dari', en: 'Start From' },
  bookNow: { id: 'Book Now', en: 'Book Now' },
  includes: { id: 'Termasuk:', en: 'Includes:' },
};

const waMsg = {
  id: 'Hai Admin, saya ingin booking jadwal di Tezz Babershop',
  en: "Hi Admin, I'd like to book an appointment at Tezz Babershop"
};

const pricingData = [
  {
    name: { id: 'Haircut Services', en: 'Haircut Services' },
    icon: '✂️',
    price: '35.000',
    popular: false,
    features: [
      { id: 'Regular Cut', en: 'Regular Cut' },
      { id: 'Premium Hair Cut', en: 'Premium Hair Cut' },
      { id: 'Signature VIP', en: 'Signature VIP' },
      { id: 'Konsultasi gaya gratis', en: 'Free style consultation' },
    ]
  },
  {
    name: { id: 'Hair & Face Treatment', en: 'Hair & Face Treatment' },
    icon: '💆',
    price: '50.000',
    popular: true,
    features: [
      { id: 'Facial Treatment', en: 'Facial Treatment' },
      { id: 'Creambath & Hair Mask', en: 'Creambath & Hair Mask' },
      { id: 'Anti Ketombe Treatment', en: 'Anti-Dandruff Treatment' },
      { id: 'Hot Towel Shaving', en: 'Hot Towel Shaving' },
      { id: 'Produk premium', en: 'Premium products' },
    ]
  },
  {
    name: { id: 'Hair Coloring', en: 'Hair Coloring' },
    icon: '🎨',
    price: '75.000',
    popular: false,
    features: [
      { id: 'Basic Color', en: 'Basic Color' },
      { id: 'Bleaching', en: 'Bleaching' },
      { id: 'Highlight Coloring', en: 'Highlight Coloring' },
      { id: 'Full Hair Coloring', en: 'Full Hair Coloring' },
      { id: 'Fashion Color', en: 'Fashion Color' },
    ]
  },
  {
    name: { id: 'Styling & Texture', en: 'Styling & Texture' },
    icon: '💈',
    price: '80.000',
    popular: false,
    features: [
      { id: 'Downperm & Texture Perm', en: 'Downperm & Texture Perm' },
      { id: 'Design Perm', en: 'Design Perm' },
      { id: 'Comma Hair & Two Block', en: 'Comma Hair & Two Block' },
      { id: 'Curly Styling', en: 'Curly Styling' },
      { id: 'Bye-Bye Pomade', en: 'Bye-Bye Pomade' },
    ]
  }
];

export function initPricing() {
  render();
  window.addEventListener('langChange', render);
}

function render() {
  const section = document.getElementById('pricing');
  const lang = getLang();

  section.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-12 reveal">
        <p class="text-[#d4a853] tracking-[0.2em] text-sm font-semibold uppercase mb-3 font-['Outfit']">
          ─── ${t(txt.label)} ───
        </p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-tight mb-4 font-['Outfit'] whitespace-pre-line">
          ${t(txt.title)}
        </h2>
        <p class="text-gray-400 max-w-xl mx-auto">${t(txt.desc)}</p>
      </div>

      <!-- Pricing Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${pricingData.map((pkg, i) => `
          <div class="reveal stagger-${i + 1} ${pkg.popular ? 'pricing-popular' : ''} card-hover bg-[#1a1a1a] rounded-2xl p-6 flex flex-col">
            <!-- Icon & Name -->
            <div class="text-center mb-6">
              <div class="text-4xl mb-3">${pkg.icon}</div>
              <h3 class="text-lg font-bold text-white font-['Outfit'] uppercase tracking-wide">${t(pkg.name)}</h3>
            </div>

            <!-- Price -->
            <div class="text-center mb-6 pb-6 border-b border-[#2a2a2a]">
              <p class="text-xs text-gray-400 uppercase tracking-wider mb-1">${t(txt.startFrom)}</p>
              <p class="text-4xl font-black text-[#d4a853] font-['Outfit']">
                Rp ${pkg.price}
              </p>
            </div>

            <!-- Features -->
            <div class="flex-1 mb-6">
              <p class="text-xs text-gray-400 uppercase tracking-wider mb-3">${t(txt.includes)}</p>
              <ul class="space-y-3">
                ${pkg.features.map(f => `
                  <li class="flex items-start gap-2 text-sm text-gray-300">
                    <svg class="w-4 h-4 text-[#d4a853] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    ${t(f)}
                  </li>
                `).join('')}
              </ul>
            </div>

            <!-- CTA Button -->
            <a href="https://wa.me/6281234567890?text=${encodeURIComponent(waMsg[lang])}" 
               target="_blank"
               class="${pkg.popular ? 'bg-[#d4a853] text-black hover:bg-[#e8bc6a]' : 'border border-[#d4a853] text-[#d4a853] hover:bg-[#d4a853] hover:text-black'} font-bold py-3 px-6 rounded-full text-center text-sm tracking-wide transition-all block">
              ${t(txt.bookNow)}
            </a>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
