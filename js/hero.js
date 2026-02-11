// ===== hero.js — Hero Section =====
import { getLang, t } from './i18n.js';

const txt = {
  subtitle: { id: 'PREMIUM BARBERSHOP', en: 'PREMIUM BARBERSHOP' },
  title1: { id: 'TEZZ', en: 'TEZZ' },
  title2: { id: 'BABERSHOP', en: 'BABERSHOP' },
  tagline: {
    id: 'Gaya Rambut Menentukan\nKarakter Pria',
    en: 'Your Hairstyle Defines\nYour Character'
  },
  desc: {
    id: 'Pengalaman grooming terbaik dengan sentuhan profesional. Tampil percaya diri dengan gaya yang tepat.',
    en: 'The finest grooming experience with a professional touch. Look confident with the perfect style.'
  },
  bookNow: { id: 'Book Now', en: 'Book Now' },
  explore: { id: 'Lihat Layanan', en: 'Explore Services' },
};

const waMsg = {
  id: 'Hai Admin, saya ingin booking jadwal di Tezz Babershop',
  en: "Hi Admin, I'd like to book an appointment at Tezz Babershop"
};

export function initHero() {
  render();
  startTypingAnimation();
  window.addEventListener('langChange', () => {
    render();
    startTypingAnimation();
  });
}

function startTypingAnimation() {
  const element = document.querySelector('.typing-animation');
  if (!element) return;

  const lang = getLang();
  const text = t(txt.title2);
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  function type() {
    if (isPaused) {
      setTimeout(type, 2000); // Pause 2 detik sebelum mulai hapus
      isPaused = false;
      return;
    }

    if (!isDeleting && charIndex < text.length) {
      // Mengetik
      element.textContent = text.substring(0, charIndex + 1);
      charIndex++;
      setTimeout(type, 150); // Kecepatan ngetik
    } else if (!isDeleting && charIndex === text.length) {
      // Selesai ngetik, pause sebentar
      isPaused = true;
      isDeleting = true;
      setTimeout(type, 2000);
    } else if (isDeleting && charIndex > 0) {
      // Menghapus
      element.textContent = text.substring(0, charIndex - 1);
      charIndex--;
      setTimeout(type, 100); // Kecepatan hapus
    } else if (isDeleting && charIndex === 0) {
      // Selesai hapus, mulai lagi
      isDeleting = false;
      setTimeout(type, 500);
    }
  }

  type();
}

function render() {
  const section = document.getElementById('hero');
  const lang = getLang();
  section.innerHTML = `
    <!-- Background -->
    <div class="absolute inset-0">
      <img src="./img/hero.jpg" 
           alt="Barbershop" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0a0a0a]"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
      <p class="tracking-[0.3em] text-sm md:text-base font-semibold mb-6 uppercase font-['Outfit'] text-[#d4a853] animate-pulse-gold inline-block px-4 py-1 border border-[#d4a853]/30 rounded-full reveal">
        ✦ ${t(txt.subtitle)} ✦
      </p>
      
      <h1 class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase leading-none mb-6 font-['Outfit']">
        <span class="text-white block">${t(txt.title1)}</span>
        <span class="gold-text block typing-animation"></span>
      </h1>
      
      <p class="text-lg md:text-2xl text-gray-300 max-w-2xl mb-4 whitespace-pre-line font-light leading-relaxed reveal">${t(txt.tagline)}</p>
      <p class="text-gray-400 max-w-lg mb-10 text-sm md:text-base reveal stagger-1">${t(txt.desc)}</p>
      
      <div class="flex flex-col sm:flex-row gap-4 reveal stagger-2">
        <a href="https://wa.me/6281234567890?text=${encodeURIComponent(waMsg[lang])}" 
           target="_blank" 
           class="btn-glow bg-[#d4a853] hover:bg-[#e8bc6a] text-black font-bold py-4 px-10 rounded-full text-lg tracking-wide transition-all inline-flex items-center justify-center gap-3">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.313 0-4.445-.775-6.155-2.084l-.43-.334-3.162 1.06 1.06-3.162-.334-.43A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
          ${t(txt.bookNow)}
        </a>
        <a href="#services" 
           class="border-2 border-[#d4a853] text-[#d4a853] hover:bg-[#d4a853] hover:text-black font-bold py-4 px-10 rounded-full text-lg tracking-wide transition-all text-center">
          ${t(txt.explore)}
        </a>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
      <svg class="w-6 h-6 text-[#d4a853]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
      </svg>
    </div>
  `;
}