<script setup>
import { useI18n } from 'vue-i18n';
import bgPatternImg from '../../assets/Navbar/Bg-img.jpg';
import hoverBgImg from '../../assets/Navbar/hover-bg.jpg';

const { t, locale } = useI18n();

const navLinks = [
  { key: 'about', href: '#about' },
  { key: 'marble', href: '#marble' },
  { key: 'basco', href: '#basco' },
  { key: 'landscape', href: '#landscape' },
  { key: 'projects', href: '#projects' },
  { key: 'contact', href: '#contact-cta' }
];

const divisionChannels = [
  {
    id: 'instagram',
    labelKey: 'footer.channels.instagram',
    items: [
      { divKey: 'marble', href: 'https://instagram.com/', display: 'Marble' },
      { divKey: 'basco', href: 'https://instagram.com/', display: 'Basco' },
      { divKey: 'landscape', href: 'https://instagram.com/', display: 'Landscape' }
    ]
  },
  {
    id: 'whatsapp',
    labelKey: 'footer.channels.whatsapp',
    items: [
      { divKey: 'marble', href: 'https://wa.me/0000000000', display: 'Marble' },
      { divKey: 'basco', href: 'https://wa.me/0000000000', display: 'Basco' },
      { divKey: 'landscape', href: 'https://wa.me/0000000000', display: 'Landscape' }
    ]
  },
  {
    id: 'facebook',
    labelKey: 'footer.channels.facebook',
    items: [
      { divKey: 'marble', href: 'https://facebook.com/', display: 'Marble' },
      { divKey: 'basco', href: 'https://facebook.com/', display: 'Basco' },
      { divKey: 'landscape', href: 'https://facebook.com/', display: 'Landscape' }
    ]
  },
  {
    id: 'phones',
    labelKey: 'footer.channels.phones',
    isTel: true,
    items: [
      { divKey: 'marble', href: 'tel:+0000000000', display: '+000 000 0001' },
      { divKey: 'basco', href: 'tel:+0000000000', display: '+000 000 0002' },
      { divKey: 'landscape', href: 'tel:+0000000000', display: '+000 000 0003' }
    ]
  },
  {
    id: 'tiktok',
    labelKey: 'footer.channels.tiktok',
    items: [
      { divKey: 'marble', href: 'https://tiktok.com/', display: 'Marble' },
      { divKey: 'basco', href: 'https://tiktok.com/', display: 'Basco' },
      { divKey: 'landscape', href: 'https://tiktok.com/', display: 'Landscape' }
    ]
  }
];

function getLabelText(channelKey, divKey) {
  return `${t(`footer.channels.${channelKey}`)} — ${t(`footer.divisions.${divKey}`)}`;
}
</script>

<template>
  <footer
    :style="{
      backgroundImage: `url(${bgPatternImg})`,
      '--site-bg': `url(${bgPatternImg})`,
      '--hover-bg': `url(${hoverBgImg})`
    }"
    class="relative w-full bg-[#bec1c2] bg-repeat bg-[length:380px_380px] sm:bg-[length:460px_460px] bg-top text-[#26292E] border-t border-[#3A3F47]/20 overflow-x-clip"
  >
    <!-- Soft light wash matching light sections -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[#F5EFE6]/30" />

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-8">

      <!-- Top Row: Brand, Quick Links, Location & LinkedIn -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#3A3F47]/20">
        <div class="lg:col-span-5">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5E7EB]/90 border-2 border-[#3A3F47]/30 mb-4">
            <span class="w-2 h-2 rounded-full bg-[#4B5563]" />
            <span class="text-xs font-extrabold tracking-wide text-[#26292E]">SNQ CONTRACTING</span>
          </div>

          <h2 class="text-xl sm:text-2xl font-extrabold text-[#26292E] leading-snug">
            {{ t('footer.brandTitle') }}
          </h2>
          <p class="mt-2.5 text-sm text-[#3A3F47] leading-relaxed font-bold max-w-md">
            {{ t('footer.brandDesc') }}
          </p>

          <!-- LinkedIn (1) -->
          <div class="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              :title="t('footer.linkedinTooltip')"
              :aria-label="t('footer.linkedinTooltip')"
              class="footer-dark-hover tap-safe inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#1F232A] border-2 border-[#3A3F47]/40 text-xs sm:text-sm font-extrabold text-[#F9FAFB] shadow-xs transition-all duration-300"
            >
              <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="lg:col-span-4">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-[#3A3F47] mb-4">
            {{ t('footer.linksTitle') }}
          </h3>
          <ul class="grid grid-cols-2 gap-2.5">
            <li v-for="link in navLinks" :key="link.key">
              <a
                :href="link.href"
                class="tap-safe inline-flex items-center gap-2 text-sm font-extrabold text-[#26292E] hover:text-[#4B5563] transition-colors duration-200"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-[#4B5563]" />
                <span>{{ t(`footer.links.${link.key}`) }}</span>
              </a>
            </li>
          </ul>
        </div>

        <!-- Location -->
        <div class="lg:col-span-3">
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-[#3A3F47] mb-4">
            {{ t('footer.locationTitle') }}
          </h3>
          <div
            :style="{ backgroundImage: `url(${hoverBgImg})` }"
            class="rounded-2xl bg-[#1F232A] bg-cover bg-center border-2 border-[#3A3F47]/35 p-4 text-[#F9FAFB] shadow-sm"
          >
            <div class="flex items-start gap-3">
              <div class="w-9 h-9 rounded-xl bg-[#4B5563] text-[#F9FAFB] flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p class="text-sm font-extrabold text-[#F9FAFB]">
                  {{ t('footer.locationText') }}
                </p>
                <a
                  href="https://maps.google.com/?q=SNQ+Contracting"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E5E7EB] hover:text-white transition-colors"
                >
                  <span>{{ t('footer.openMap') }}</span>
                  <svg
                    class="w-3.5 h-3.5"
                    :class="locale === 'ar' ? 'rotate-180' : ''"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2.5"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Channels Matrix: Dark cards -> Light pattern hover -->
      <div class="py-9 border-b border-[#3A3F47]/20">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div
            v-for="channel in divisionChannels"
            :key="channel.id"
            class="footer-card-dark rounded-2xl border-2 border-[#3A3F47]/35 p-4 shadow-sm transition-all duration-300"
          >
            <div class="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E5E7EB]/15">
              <div class="flex items-center gap-2 min-w-0">
                <span class="footer-logo-badge w-7 h-7 rounded-lg bg-[#4B5563] text-[#F9FAFB] flex items-center justify-center shrink-0 transition-colors duration-200">
                  <!-- Instagram -->
                  <svg v-if="channel.id === 'instagram'" class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                  </svg>

                  <!-- WhatsApp -->
                  <svg v-else-if="channel.id === 'whatsapp'" class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.99 14.23c-.25.7-1.46 1.34-2.01 1.43-.54.09-1.22.13-1.97-.12-.45-.15-1.04-.34-1.79-.67-3.15-1.36-5.2-4.53-5.36-4.74-.16-.21-1.28-1.7-1.28-3.25 0-1.55.81-2.31 1.1-2.62.29-.31.63-.39.84-.39.21 0 .42 0 .61.01.2.01.46-.07.72.55.26.62.89 2.17.97 2.33.08.16.13.34.02.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.32.33-.14.64.18.31.81 1.34 1.74 2.17 1.2 1.07 2.21 1.4 2.52 1.56.31.16.5.13.68-.08.18-.21.79-.92 1-1.24.21-.31.42-.26.71-.16.29.1 1.84.87 2.16 1.03.31.16.52.23.6.37.08.13.08.78-.17 1.48Z" />
                  </svg>

                  <!-- Facebook -->
                  <svg v-else-if="channel.id === 'facebook'" class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
                  </svg>

                  <!-- Phone -->
                  <svg v-else-if="channel.id === 'phones'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>

                  <!-- TikTok -->
                  <svg v-else class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M16.6 5.82A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
                  </svg>
                </span>

                <span class="footer-card-title text-xs sm:text-sm font-extrabold text-[#F9FAFB] truncate transition-colors duration-200">
                  {{ t(channel.labelKey) }}
                </span>
              </div>

              <span class="footer-count text-[11px] font-extrabold text-[#D1D5DB] shrink-0">3</span>
            </div>

            <div class="space-y-2">
              <a
                v-for="item in channel.items"
                :key="`${channel.id}-${item.divKey}`"
                :href="item.href"
                :target="channel.isTel ? undefined : '_blank'"
                :rel="channel.isTel ? undefined : 'noopener noreferrer'"
                :title="getLabelText(channel.id, item.divKey)"
                :aria-label="getLabelText(channel.id, item.divKey)"
                class="footer-channel-btn tap-safe w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#2A2F38] border border-[#9CA3AF]/25 text-xs font-extrabold text-[#F9FAFB] transition-all duration-200"
              >
                <span class="truncate">{{ t(`footer.divisions.${item.divKey}`) }}</span>
                <span class="text-[10px] text-[#D1D5DB] shrink-0" dir="ltr">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Credits -->
      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm font-extrabold text-[#3A3F47] text-center sm:text-start">
        <p>
          © {{ new Date().getFullYear() }} SNQ Contracting. {{ t('footer.rights') }}
        </p>

        <p class="tracking-wide text-[#26292E]">
          by <span class="underline decoration-[#3A3F47]/60 underline-offset-4">FAYEZ ALQEDRA</span>
        </p>
      </div>

    </div>
  </footer>
</template>

<style scoped>
.tap-safe {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

.footer-card-dark {
  background-image: var(--hover-bg);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-color: #181A1F;
  color: #F9FAFB;
}

@media (hover: hover) and (pointer: fine) {
  .footer-dark-hover:hover,
  .footer-card-dark:hover {
    background-image: var(--site-bg);
    background-repeat: repeat;
    background-size: 420px 420px;
    background-position: top center;
    background-color: #E5E7EB;
    border-color: #26292E;
    color: #26292E;
  }

  .footer-card-dark:hover .footer-card-title,
  .footer-card-dark:hover .footer-count {
    color: #26292E;
  }

  .footer-card-dark:hover .footer-logo-badge {
    background-color: #26292E;
    color: #F9FAFB;
  }

  .footer-card-dark:hover .footer-channel-btn {
    background-color: #E5E7EB;
    border-color: #3A3F47;
    color: #26292E;
  }

  .footer-channel-btn:hover {
    background-color: #F9FAFB;
    border-color: #26292E;
    color: #181A1F;
  }
}
</style>