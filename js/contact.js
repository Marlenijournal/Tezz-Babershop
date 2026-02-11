// ===== contact.js — Contact Section (Footer Layout) =====
import { getLang, t } from './i18n.js';

const txt = {
  label: { id: 'Hubungi Kami', en: 'Contact Us' },
  title: { id: 'Siap Tampil Beda?', en: 'Ready For A New Look?' },
  desc: {
    id: 'Booking sekarang atau hubungi kami untuk informasi lebih lanjut.',
    en: 'Book now or contact us for more information.'
  },
  bookViaWa: { id: 'Book via WhatsApp', en: 'Book via WhatsApp' },
  waDesc: {
    id: 'Chat langsung dengan admin kami untuk booking jadwal.',
    en: 'Chat directly with our admin to book your appointment.'
  },
  visitUs: { id: 'Kunjungi Kami', en: 'Visit Us' },
  address: { id: 'Jl. Sudirman No. 123, Kebayoran Baru, Jakarta Selatan', en: 'Jl. Sudirman No. 123, Kebayoran Baru, South Jakarta' },
  followUs: { id: 'Ikuti Kami', en: 'Follow Us' },
  email: { id: 'Email Kami', en: 'Email Us' },
  openHours: { id: 'Jam Operasional', en: 'Opening Hours' },
  hours: { id: 'Senin - Minggu: 09.00 - 21.00 WIB', en: 'Monday - Sunday: 09:00 AM - 09:00 PM' },
};

const waMsg = {
  id: 'Hai Admin, saya ingin tanya tentang layanan di Tezz Babershop',
  en: "Hi Admin, I'd like to ask about services at Tezz Babershop"
};

const socials = [
  {
    name: 'Instagram',
    url: 'https://instagram.com',
    icon: `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`
  },
  {
    name: 'Facebook',
    url: 'https://facebook.com',
    icon: `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`
  },
  {
    name: 'TikTok',
    url: 'https://tiktok.com',
    icon: `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.51a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.43v-7.15a8.16 8.16 0 005.58 2.2V11.2a4.85 4.85 0 01-2-.51z"/></svg>`
  },
  {
    name: 'X',
    url: 'https://x.com',
    icon: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
  }
];

export function initContact() {
  render();
  window.addEventListener('langChange', render);
}

function render() {
  const section = document.getElementById('contact-content');
  const lang = getLang();

  section.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- CTA Section -->
      <div class="text-center mb-16 reveal">
        <p class="text-[#d4a853] tracking-[0.2em] text-sm font-semibold uppercase mb-3 font-['Outfit']">
          ─── ${t(txt.label)} ───
        </p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-tight mb-4 font-['Outfit']">
          ${t(txt.title)}
        </h2>
        <p class="text-gray-400 max-w-xl mx-auto mb-8">${t(txt.desc)}</p>
        
        <!-- WhatsApp CTA Button -->
        <a href="https://wa.me/6281234567890?text=${encodeURIComponent(waMsg[lang])}" 
           target="_blank"
           class="inline-flex items-center gap-3 bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-300 group">
          <svg class="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.313 0-4.445-.775-6.155-2.084l-.43-.334-3.162 1.06 1.06-3.162-.334-.43A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
          ${t(txt.bookViaWa)}
        </a>
      </div>

      <!-- Footer Info Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-gray-800">
        <!-- Address -->
        <div class="reveal">
          <h4 class="font-bold text-white font-['Outfit'] text-lg mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-[#d4a853]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            ${t(txt.visitUs)}
          </h4>
          <p class="text-gray-400 text-sm leading-relaxed">${t(txt.address)}</p>
        </div>

        <!-- Opening Hours -->
        <div class="reveal stagger-1">
          <h4 class="font-bold text-white font-['Outfit'] text-lg mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-[#d4a853]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            ${t(txt.openHours)}
          </h4>
          <p class="text-gray-400 text-sm">${t(txt.hours)}</p>
        </div>

        <!-- Email -->
        <div class="reveal stagger-2">
          <h4 class="font-bold text-white font-['Outfit'] text-lg mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-[#d4a853]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            ${t(txt.email)}
          </h4>
          <a href="mailto:hello@tezzbabershop.com" class="text-[#d4a853] text-sm hover:underline">hello@tezzbabershop.com</a>
        </div>

        <!-- Social Media -->
        <div class="reveal stagger-3">
          <h4 class="font-bold text-white font-['Outfit'] text-lg mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-[#d4a853]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"/>
            </svg>
            ${t(txt.followUs)}
          </h4>
          <div class="flex gap-4">
            ${socials.map(s => `
              <a href="${s.url}" target="_blank" class="social-icon hover:text-[#d4a853] transition-colors" aria-label="${s.name}">
                ${s.icon}
              </a>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Map Section -->
      <div class="pt-12 reveal">
        <div class="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.1234567890!2d106.82321!3d-6.22499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnMjkuOSJTIDEwNsKwNDknMjMuNiJF!5e0!3m2!1sid!2sid!4v1234567890"
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </div>
    </div>
  `;
}