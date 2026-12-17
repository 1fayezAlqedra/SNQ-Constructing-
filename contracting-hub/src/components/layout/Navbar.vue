<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { useI18n } from 'vue-i18n';
import { applyDirection } from '../../locales';
import bgImg from '../../assets/Navbar/Bg-img.jpg';
import hoverBgImg from '../../assets/Navbar/hover-bg.jpg';
import defaultLogo from '../../assets/Navbar/logo.png';

defineProps({
  phone: {
    type: String,
    default: '+966500000000'
  },
  logo: {
    type: String,
    default: defaultLogo
  }
});

const { locale, t } = useI18n();
const mobileMenuOpen = ref(false);
const divisionsOpen = ref(false);

const navLinks = [
  { key: 'nav.home', href: '#' },
  { key: 'nav.about', href: '#about' }
];

const divisionLinks = [
  { key: 'nav.marble', href: '#marble' },
  { key: 'nav.landscape', href: '#landscape' },
  { key: 'nav.interlock', href: '#interlock' }
];

// Switch active locale and sync document language and direction
function toggleLanguage() {
  const nextLocale = locale.value === 'ar' ? 'en' : 'ar';
  locale.value = nextLocale;
  localStorage.setItem('locale', nextLocale);
  applyDirection(nextLocale);
}

function closeMobileMenu() {
  mobileMenuOpen.value = false;
  divisionsOpen.value = false;
}

// Close mobile drawer automatically when viewport expands to full desktop (>= 1280px)
function handleResize() {
  if (window.innerWidth >= 1280 && mobileMenuOpen.value) {
    closeMobileMenu();
  }
}

// Lock background scrolling while drawer is open
watch(mobileMenuOpen, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

onMounted(() => {
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
  document.body.style.overflow = '';
});
</script>

<template>
  <header
    :style="{
      backgroundImage: `url(${bgImg})`,
      '--hover-bg': `url(${hoverBgImg})`
    }"
    class="sticky top-0 z-50 w-full bg-repeat bg-[length:380px_380px] sm:bg-[length:460px_460px] bg-top text-[#26292E] border-b border-[#3A3F47]/25 shadow-md"
  >
    <!-- Soft light wash to calm down heavy texture repetition -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[#F5EFE6]/10" />

    <div class="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
      <div class="h-22 sm:h-26 flex items-center justify-between gap-2 sm:gap-4">

        <!-- Brand Logo -->
        <a href="#" class="flex items-center shrink-0 group py-1">
          <img
            :src="logo"
            :alt="t('brand.name')"
            class="h-28 sm:h-36 lg:h-40 w-auto object-contain shrink-0 scale-125 origin-center transition-transform duration-200 group-hover:scale-150"
          />
        </a>

        <!-- Desktop Navigation Links with Dark Gray Text & Grayscale Hover -->
        <nav aria-label="Primary" class="hidden xl:flex items-center gap-2 2xl:gap-3 text-sm sm:text-[15px] font-extrabold text-[#26292E]">
          <a
            href="#"
            class="nav-hover-bg px-3.5 py-2 rounded-lg transition-all duration-200 whitespace-nowrap"
          >
            {{ t('nav.home') }}
          </a>
          <a
            href="#about"
            class="nav-hover-bg px-3.5 py-2 rounded-lg transition-all duration-200 whitespace-nowrap"
          >
            {{ t('nav.about') }}
          </a>
          <a
            v-for="div in divisionLinks"
            :key="div.key"
            :href="div.href"
            class="nav-hover-bg px-3.5 py-2 rounded-lg transition-all duration-200 whitespace-nowrap"
          >
            {{ t(div.key) }}
          </a>
          <a
            href="#projects"
            class="nav-hover-bg px-3.5 py-2 rounded-lg transition-all duration-200 whitespace-nowrap"
          >
            {{ t('nav.projects') }}
          </a>
        </nav>

        <!-- Actions, Language Switcher & Mobile/Compact-Desktop Menu Toggle -->
        <div class="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <!-- Free Site Visit CTA (Grayscale Button) -->
          <a
            href="#inquiry"
            class="hidden md:inline-flex items-center justify-center text-xs sm:text-sm font-extrabold bg-[#4B5563] hover:bg-[#374151] text-[#F3F4F6] px-3.5 lg:px-4 py-2.5 rounded-lg border border-[#26292E]/40 shadow-sm transition whitespace-nowrap"
          >
            {{ t('nav.cta') }}
          </a>

          <!-- Language Switcher -->
          <button
            type="button"
            @click="toggleLanguage"
            class="nav-hover-bg min-w-10 h-9 sm:h-10 px-2.5 sm:px-3 rounded-lg border-2 border-[#3A3F47]/40 bg-[#E5E7EB]/70 text-xs font-extrabold text-[#26292E] transition cursor-pointer whitespace-nowrap"
          >
            {{ locale === 'ar' ? 'EN' : 'عربي' }}
          </button>

          <!-- Phone Call Button -->
          <a
            :href="`tel:${phone}`"
            :aria-label="t('nav.call')"
            :title="t('nav.call')"
            class="nav-hover-bg w-9 h-9 sm:w-10 sm:h-10 rounded-lg border-2 border-[#3A3F47]/40 bg-[#E5E7EB]/70 flex items-center justify-center text-[#26292E] transition shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>

          <!-- Shown on Mobile, Tablet, and Narrow Desktop (< 1280px) -->
          <button
            type="button"
            @click="mobileMenuOpen = true"
            :aria-expanded="mobileMenuOpen"
            :aria-label="t('nav.openMenu')"
            class="xl:hidden w-12 h-12 rounded-2xl bg-[#374151]/90 hover:bg-[#26292E] border border-[#6B7280]/70 hover:border-[#9CA3AF] flex items-center justify-center transition cursor-pointer shrink-0 shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#E5E7EB" stroke-width="2.8" stroke-linecap="round">
              <line x1="4" y1="6.5" x2="20" y2="6.5" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17.5" x2="20" y2="17.5" />
            </svg>
          </button>
        </div>

      </div>
    </div>

    <!-- Edge Side Drawer for Mobile, Tablet & Narrow Desktop (< 1280px) -->
    <Teleport to="body">
      <div
        v-if="mobileMenuOpen"
        class="fixed inset-0 z-[100] xl:hidden flex justify-end"
      >
        <!-- Dimmed backdrop over the rest of the page -->
        <div
          @click="closeMobileMenu"
          class="flex-1 bg-black/50 backdrop-blur-[2px]"
        />

        <!-- Drawer panel anchored to the screen edge -->
        <aside
          :style="{ backgroundImage: `url(${hoverBgImg})` }"
          class="relative z-10 w-[82vw] sm:w-[55vw] md:w-[44vw] max-w-md h-full bg-cover bg-center bg-no-repeat text-[#E5E7EB] border-s border-white/15 shadow-2xl overflow-y-auto"
        >
          <div class="min-h-full w-full bg-[#181A1F]/80 px-6 py-7 flex flex-col justify-between">

            <!-- Top Close (X) Button -->
            <div class="flex items-center justify-end">
              <button
                type="button"
                @click="closeMobileMenu"
                :aria-label="t('nav.closeMenu')"
                class="w-11 h-11 rounded-full border border-[#9CA3AF]/30 bg-[#26292E]/75 hover:bg-[#4B5563]/60 hover:border-[#D1D5DB] flex items-center justify-center text-[#E5E7EB] transition cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <!-- Centered Navigation Links & Expandable Divisions -->
            <nav aria-label="Drawer Navigation" class="my-auto py-6 flex flex-col items-center text-center space-y-4">
              <a
                v-for="link in navLinks"
                :key="link.key"
                :href="link.href"
                @click="closeMobileMenu"
                class="drawer-item-hover px-5 py-2.5 rounded-xl text-xl font-bold text-[#E5E7EB] transition-all duration-200"
              >
                {{ t(link.key) }}
              </a>

              <!-- Expandable Divisions Dropdown -->
              <div class="w-full max-w-xs flex flex-col items-center">
                <button
                  type="button"
                  @click="divisionsOpen = !divisionsOpen"
                  class="drawer-item-hover inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xl font-bold text-[#E5E7EB] transition-all duration-200 cursor-pointer"
                >
                  <span>{{ locale === 'ar' ? 'القطاعات' : 'Divisions' }}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-4 h-4 transition-transform duration-200"
                    :class="{ 'rotate-180': divisionsOpen }"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2.2"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <div
                  v-if="divisionsOpen"
                  class="mt-3 w-full rounded-2xl bg-[#1F2228]/85 border border-[#9CA3AF]/20 py-3 px-4 space-y-2"
                >
                  <a
                    v-for="div in divisionLinks"
                    :key="div.key"
                    :href="div.href"
                    @click="closeMobileMenu"
                    class="drawer-item-hover block px-3 py-2 rounded-lg text-sm sm:text-base font-semibold text-[#D1D5DB] transition-all duration-200"
                  >
                    {{ t(div.key) }}
                  </a>
                </div>
              </div>

              <a
                href="#projects"
                @click="closeMobileMenu"
                class="drawer-item-hover px-5 py-2.5 rounded-xl text-xl font-bold text-[#E5E7EB] transition-all duration-200"
              >
                {{ t('nav.projects') }}
              </a>

              <a
                href="#inquiry"
                @click="closeMobileMenu"
                class="drawer-item-hover px-5 py-2.5 rounded-xl text-xl font-bold text-[#E5E7EB] transition-all duration-200"
              >
                {{ t('nav.cta') }}
              </a>
            </nav>

            <!-- Bottom Language Button -->
            <div class="pt-4">
              <button
                type="button"
                @click="toggleLanguage"
                class="drawer-item-hover w-full py-3.5 px-6 rounded-xl border border-[#9CA3AF]/30 bg-[#26292E]/70 text-sm sm:text-base font-bold tracking-wider uppercase text-[#E5E7EB] transition-all duration-200 cursor-pointer"
              >
                {{ locale === 'ar' ? 'ENGLISH' : 'العربية' }}
              </button>
            </div>

          </div>
        </aside>
      </div>
    </Teleport>
  </header>
</template>

<style scoped>
/* Dark gray text with grayscale hover state */
.nav-hover-bg:hover {
  background-color: #3A3F47;
  background-image: var(--hover-bg);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-color: #26292E;
  color: #F3F4F6;
}

/* Grayscale hover accent inside the mobile side drawer */
.drawer-item-hover:hover {
  background-color: rgba(107, 114, 128, 0.35);
  color: #F9FAFB;
  box-shadow: inset 0 0 0 1px rgba(209, 213, 219, 0.3);
}
</style>