<script setup>
import { useI18n } from 'vue-i18n';
import hoverBgImg from '../../assets/Navbar/hover-bg.jpg';

const { t, locale } = useI18n();

const highlights = [
  {
    key: 'quality',
    icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'
  },
  {
    key: 'precision',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    key: 'commitment',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
  }
];

const standards = [
  'about.card.point1',
  'about.card.point2',
  'about.card.point3'
];
</script>

<template>
  <section
    id="about"
    aria-labelledby="about-heading"
    :style="{
      '--hover-bg': `url(${hoverBgImg})`
    }"
    class="relative w-full py-16 sm:py-20 lg:py-24 bg-[#F5EFE6] text-[#4A2C18] border-t border-[#4A2C18]/15 overflow-hidden"
  >
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Top Two-Column Story & Execution Card -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

        <!-- Left / Start Column: Company Narrative -->
        <div class="lg:col-span-7">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5EFE6]/90 border-2 border-[#4A2C18]/25 mb-5">
            <span class="w-2 h-2 rounded-full bg-[#9A5B2A]" />
            <span class="text-xs sm:text-sm font-extrabold tracking-normal text-[#4A2C18]">
              {{ t('about.badge') }}
            </span>
          </div>

          <h2
            id="about-heading"
            class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#4A2C18] leading-[1.35] lg:leading-[1.25] tracking-normal"
          >
            {{ t('about.title') }}
          </h2>

          <p class="mt-5 text-base sm:text-lg text-[#4A2C18]/90 leading-[1.8] font-bold tracking-normal">
            {{ t('about.description') }}
          </p>

          <p class="mt-4 text-sm sm:text-base text-[#4A2C18]/80 leading-[1.8] font-semibold tracking-normal">
            {{ t('about.secondaryText') }}
          </p>
        </div>

        <!-- Right / End Column: Architectural Standards Card -->
        <div class="lg:col-span-5">
          <div
            :style="{ backgroundImage: `url(${hoverBgImg})` }"
            class="relative rounded-2xl overflow-hidden bg-cover bg-center bg-no-repeat border-2 border-[#4A2C18]/25 shadow-xl"
          >
            <div class="w-full h-full bg-[#241309]/85 p-6 sm:p-8 text-[#F5EFE6]">
              <span class="inline-block text-xs font-extrabold uppercase tracking-wider text-[#E0A96D]">
                {{ t('about.card.eyebrow') }}
              </span>

              <h3 class="mt-2.5 text-xl sm:text-2xl font-extrabold text-[#F5EFE6] leading-[1.4] tracking-normal">
                {{ t('about.card.heading') }}
              </h3>

              <ul class="mt-6 space-y-3.5">
                <li
                  v-for="pointKey in standards"
                  :key="pointKey"
                  class="flex items-start gap-3 text-sm sm:text-base font-bold text-[#F5EFE6]/90 tracking-normal"
                >
                  <span class="mt-0.5 w-5 h-5 rounded-full bg-[#9A5B2A] text-[#F5EFE6] flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>{{ t(pointKey) }}</span>
                </li>
              </ul>

              <div class="mt-7 pt-5 border-t border-[#F5EFE6]/15">
                <a
                  href="#inquiry"
                  class="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl bg-[#9A5B2A] hover:bg-[#7E481F] text-[#F5EFE6] font-extrabold text-sm sm:text-base tracking-normal transition-all duration-200"
                >
                  <span>{{ t('about.card.cta') }}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-4 h-4"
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

      <!-- Bottom Three Pillars Grid with Dark Hover & Light Beige Text -->
      <div class="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        <article
          v-for="item in highlights"
          :key="item.key"
          class="about-dark-hover group rounded-2xl bg-[#F5EFE6]/90 border-2 border-[#4A2C18]/25 p-6 sm:p-7 transition-all duration-300 shadow-xs"
        >
          <div class="w-12 h-12 rounded-xl bg-[#9A5B2A] group-hover:bg-[#C87D3E] text-[#F5EFE6] flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
              <path stroke-linecap="round" stroke-linejoin="round" :d="item.icon" />
            </svg>
          </div>

          <h3 class="text-lg sm:text-xl font-extrabold text-[#4A2C18] group-hover:text-[#F5EFE6] leading-[1.4] tracking-normal transition-colors duration-200">
            {{ t(`about.highlights.${item.key}.title`) }}
          </h3>

          <p class="mt-2.5 text-sm sm:text-[15px] text-[#4A2C18]/90 group-hover:text-[#F5EFE6]/90 leading-[1.75] font-bold tracking-normal transition-colors duration-200">
            {{ t(`about.highlights.${item.key}.desc`) }}
          </p>
        </article>
      </div>

    </div>
  </section>
</template>

<style scoped>
/* Dark hover overlay over hover background with light beige text */
.about-dark-hover {
  position: relative;
}

.about-dark-hover:hover {
  background-color: #241309;
  background-image: linear-gradient(rgba(36, 19, 9, 0.82), rgba(36, 19, 9, 0.82)), var(--hover-bg);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-color: #9A5B2A;
  color: #F5EFE6;
}
</style>