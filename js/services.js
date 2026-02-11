// ===== services.js — Services Section with Category Tabs + Individual Images =====
import { getLang, t } from './i18n.js';

const txt = {
    label: { id: 'Layanan Kami', en: 'Our Services' },
    title: { id: 'Layanan Premium\nUntuk Pria Modern', en: 'Premium Services\nFor Modern Men' },
    desc: {
        id: 'Pilih layanan terbaik sesuai kebutuhanmu. Semua dikerjakan oleh barber profesional berpengalaman.',
        en: 'Choose the best service for your needs. All performed by experienced professional barbers.'
    },
};

const categories = [
    {
        key: 'haircut',
        name: { id: 'Haircut Services', en: 'Haircut Services' },
        image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=80',
        services: [
            {
                name: { id: 'Regular Cut', en: 'Regular Cut' },
                desc: { id: 'Potongan rambut standar dengan hasil rapi dan presisi. Cocok untuk gaya sehari-hari yang clean.', en: 'Standard haircut with neat and precise results. Perfect for a clean everyday look.' },
                image: './img/reguler.jpg'
            },
            {
                name: { id: 'Premium Hair Cut', en: 'Premium Hair Cut' },
                desc: { id: 'Potongan premium dengan konsultasi gaya dan finishing detail. Termasuk styling dan produk premium.', en: 'Premium cut with style consultation and detailed finishing. Includes styling and premium products.' },
                image: './img/premium.jpg'
            },
            {
                name: { id: 'Signature VIP', en: 'Signature VIP' },
                desc: { id: 'Pengalaman VIP lengkap: konsultasi mendalam, potong presisi, styling profesional, hot towel, dan minuman gratis.', en: 'Complete VIP experience: in-depth consultation, precision cut, professional styling, hot towel, and complimentary drink.' },
                image: './img/VIP.jpg'
            }
        ]
    },
    {
        key: 'treatment',
        name: { id: 'Hair & Face Treatment', en: 'Hair & Face Treatment' },
        image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80',
        services: [
            {
                name: { id: 'Facial Treatment', en: 'Facial Treatment' },
                desc: { id: 'Perawatan wajah lengkap untuk kulit bersih, cerah dan segar. Menggunakan produk skincare premium.', en: 'Complete facial care for clean, bright and fresh skin. Using premium skincare products.' },
                image: './img/facialTreatment.jpg'
            },
            {
                name: { id: 'Creambath', en: 'Creambath' },
                desc: { id: 'Perawatan rambut intensif dengan pijat kepala relaksasi untuk kelembapan dan nutrisi maksimal.', en: 'Intensive hair care with relaxing scalp massage for maximum moisture and nutrition.' },
                image: './img/creambath.jpg'
            },
            {
                name: { id: 'Hair Mask', en: 'Hair Mask' },
                desc: { id: 'Masker rambut deep conditioning untuk menutrisi, memperkuat dan mengembalikan kilau rambut.', en: 'Deep conditioning hair mask to nourish, strengthen and restore hair shine.' },
                image: './img/hairMask.jpg'
            },
            {
                name: { id: 'Perawatan Anti Ketombe', en: 'Anti-Dandruff Treatment' },
                desc: { id: 'Treatment khusus dengan formula anti-ketombe untuk mengatasi masalah kulit kepala secara efektif.', en: 'Special treatment with anti-dandruff formula to effectively combat scalp problems.' },
                image: './img/antiDandurff.jpg'
            }
        ]
    },
    {
        key: 'coloring',
        name: { id: 'Hair Coloring', en: 'Hair Coloring' },
        image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&q=80',
        services: [
            {
                name: { id: 'Basic Color', en: 'Basic Color' },
                desc: { id: 'Pewarnaan warna dasar natural: Black, Blue Black, Dark Brown. Hasil merata dan tahan lama.', en: 'Basic natural coloring: Black, Blue Black, Dark Brown. Even and long-lasting results.' },
                image: './img/basicColor.jpg'
            },
            {
                name: { id: 'Bleaching', en: 'Bleaching' },
                desc: { id: 'Proses bleaching profesional dengan produk quality untuk persiapan warna terang tanpa merusak rambut.', en: 'Professional bleaching with quality products for light color prep without damaging hair.' },
                image: './img/bleaching.jpg'
            },
            {
                name: { id: 'Highlight Coloring', en: 'Highlight Coloring' },
                desc: { id: 'Highlight warna parsial untuk tampilan dimensional, stylish dan modern tanpa full coloring.', en: 'Partial color highlights for a dimensional, stylish modern look without full coloring.' },
                image: './img/highlightColoring.jpg'
            },
            {
                name: { id: 'Full Hair Coloring', en: 'Full Hair Coloring' },
                desc: { id: 'Pewarnaan penuh seluruh rambut dengan warna pilihan. Konsultasi warna gratis sebelum proses.', en: 'Full hair coloring with your choice of color. Free color consultation before the process.' },
                image: './img/fullColoring.jpg'
            }
        ]
    },
    {
        key: 'styling',
        name: { id: 'Styling & Texture', en: 'Styling & Texture' },
        image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80',
        services: [
            {
                name: { id: 'Downperm', en: 'Downperm' },
                desc: { id: 'Meluruskan rambut secara natural untuk tampilan rapi dan sleek tanpa kesan kaku.', en: 'Naturally straighten hair for a neat and sleek appearance without stiffness.' },
                image: './img/downPerm.jpg'
            },
            {
                name: { id: 'Curl Perm', en: 'Curl Perm' },
                desc: { id: 'Menambah tekstur dan volume alami pada rambut. Hasil terlihat effortless dan natural.', en: 'Add natural texture and volume to hair. Results look effortless and natural.' },
                image: './img/curlPerm.jpg'
            },
            {
                name: { id: 'Conrows', en: 'Conrows' },
                desc: { id: 'Perm dengan desain custom yang disesuaikan bentuk wajah dan karakter rambut.', en: 'Custom-designed perm tailored to your face shape and hair character.' },
                image: './img/conrows.jpg'
            }
        ]
    }
];

let activeTab = 'haircut';
let isFirstRender = true;

export function initServices() {
    render();
    window.addEventListener('langChange', () => {
        isFirstRender = false;
        render();
    });
}

function render() {
    const section = document.getElementById('services');
    const activeCat = categories.find(c => c.key === activeTab);

    // Only use reveal animations on first render; skip on tab switches
    const revealClass = isFirstRender ? 'reveal' : 'reveal active';
    const revealLeft = isFirstRender ? 'reveal-left' : 'reveal-left active';
    const revealRight = isFirstRender ? 'reveal-right' : 'reveal-right active';

    section.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-12 ${revealClass}">
        <p class="text-[#d4a853] tracking-[0.2em] text-sm font-semibold uppercase mb-3 font-['Outfit']">
          ─── ${t(txt.label)} ───
        </p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-tight mb-4 font-['Outfit'] whitespace-pre-line">
          ${t(txt.title)}
        </h2>
        <p class="text-gray-400 max-w-xl mx-auto">${t(txt.desc)}</p>
      </div>

      <!-- Category Tabs -->
      <div class="flex flex-wrap justify-center gap-3 mb-12 ${revealClass}">
        ${categories.map(cat => `
          <button data-tab="${cat.key}" 
                  class="service-tab px-5 py-3 rounded-full text-sm font-medium border border-[#2a2a2a] bg-[#1a1a1a] text-gray-300 ${cat.key === activeTab ? 'active' : ''}">
            ${t(cat.name)}
          </button>
        `).join('')}
      </div>

      <!-- Active Category Content — Service Cards with Images -->
      <div class="flex flex-wrap justify-center gap-6 ${revealRight}">
        ${activeCat.services.map((svc, i) => `
          <div class="card-hover bg-[#1a1a1a] rounded-2xl overflow-hidden group w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]">
            <!-- Service Image -->
            <div class="relative h-48 overflow-hidden">
              <img src="${svc.image}" alt="${t(svc.name)}" 
                   class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                   loading="lazy" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent"></div>
            </div>
            <!-- Service Info -->
            <div class="p-5">
              <div class="flex items-center gap-2 mb-2">
                <div class="w-8 h-8 bg-[#d4a853]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-[#d4a853]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <h4 class="font-bold text-white font-['Outfit'] text-base">${t(svc.name)}</h4>
              </div>
              <p class="text-gray-400 text-sm leading-relaxed">${t(svc.desc)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

    // Bind tab clicks
    section.querySelectorAll('[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            activeTab = btn.dataset.tab;
            isFirstRender = false;
            render();
        });
    });

    // After first render, mark as done
    if (isFirstRender) {
        isFirstRender = false;
    }
}
