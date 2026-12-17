<script setup>
import { useI18n } from 'vue-i18n';
import heroPatternBg from '../../assets/Navbar/bg-img.jpg';
import hoverBgImg from '../../assets/Navbar/hover-bg.jpg';
import heroVillaImg from '../../assets/Hero/hero-villa.jpeg';

const { t, locale } = useI18n();

const stats = [
  { value: '+4', labelKey: 'hero.stats.experience' },
  { value: '+100', labelKey: 'hero.stats.projects' },
  { value: '4', labelKey: 'hero.stats.divisions' }
];

const quickDivisions = [
  { key: 'hero.divisions.marble', href: '#marble' },
  { key: 'hero.divisions.landscape', href: '#landscape' },
  { key: 'hero.divisions.basco', href: '#basco' },
  { key: 'hero.divisions.interlock', href: '#interlock' }
];
</script>

<template>
  <section
    aria-labelledby="hero-heading"
    :style="{
      backgroundImage: `url(${heroPatternBg})`,
      '--hover-bg': `url(${hoverBgImg})`
    }"
    class="relative w-full min-h-fit lg:min-h-[calc(100svh-6.5rem)] flex flex-col lg:flex-row items-center bg-repeat bg-[length:380px_380px] sm:bg-[length:460px_460px] bg-top text-[#26292E] overflow-hidden"
  >
    <!-- Soft light wash to calm down heavy texture repetition -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[#F5EFE6]/10" />

    <!-- Seamlessly Blended Villa Visual Layer -->
    <div
      aria-hidden="true"
      class="pointer-events-none select-none relative lg:absolute inset-x-0 bottom-0 lg:inset-y-0 w-full lg:w-[58%] h-72 sm:h-96 lg:h-full order-2 lg:order-none"
      :class="locale === 'ar' ? 'lg:left-0 lg:right-auto' : 'lg:right-0 lg:left-auto'"
    >
      <img
        :src="heroVillaImg"
        alt=""
        class="w-full h-full object-cover object-center"
        :class="locale === 'ar' ? 'hero-blend-rtl' : 'hero-blend-ltr'"
      />
    </div>

    <!-- Main Content Container -->
    <div class="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
      <div class="max-w-2xl lg:max-w-xl xl:max-w-2xl">
        <!-- Top Brand Badge -->
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5E7EB]/85 border-2 border-[#3A3F47]/40 mb-5">
          <span class="w-2 h-2 rounded-full bg-[#4B5563]" />
          <span class="text-xs sm:text-sm font-extrabold tracking-normal text-[#26292E]">
            {{ t('hero.badge') }}
          </span>
        </div>

        <!-- Main Headline -->
        <h1
          id="hero-heading"
          class="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#26292E] leading-[1.35] lg:leading-[1.2] tracking-normal"
        >
          {{ t('hero.title') }}
        </h1>

        <!-- Subtitle -->
        <p class="mt-4 sm:mt-5 text-base sm:text-lg text-[#3A3F47] leading-[1.7] max-w-xl font-bold tracking-normal">
          {{ t('hero.subtitle') }}
        </p>

        <!-- Primary & Secondary Call-to-Action Buttons (Grayscale Range) -->
        <div class="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
          <a
            href="#inquiry"
            class="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#525862] hover:bg-[#3A3F47] text-[#F5EFE6] font-extrabold text-sm sm:text-base tracking-normal border border-[#3A3F47]/50 shadow-md transition-all duration-200"
          >
            <span>{{ t('hero.primaryCta') }}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4 transition-transform duration-200"
              :class="locale === 'ar' ? 'rotate-180' : ''"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>

          <a
            href="#projects"
            class="hero-gray-hover inline-flex items-center justify-center px-7 py-4 rounded-xl bg-[#E5E7EB]/85 border-2 border-[#4B5563]/45 text-[#26292E] font-extrabold text-sm sm:text-base tracking-normal transition-all duration-200"
          >
            {{ t('hero.secondaryCta') }}
          </a>
        </div>

        <!-- Key Company Metrics (Aligned properly in both RTL & LTR) -->
        <div class="mt-8 sm:mt-10 pt-6 border-t border-[#3A3F47]/20 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
          <div
            v-for="stat in stats"
            :key="stat.labelKey"
            class="flex flex-col items-start text-start"
          >
            <span
              class="inline-block w-fit text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#26292E] leading-none"
              dir="ltr"
            >
              {{ stat.value }}
            </span>
            <span class="mt-2 text-xs sm:text-sm font-bold text-[#3A3F47] tracking-normal">
              {{ t(stat.labelKey) }}
            </span>
          </div>
        </div>
      </div>

      <!-- Quick Division Pills Bar at Bottom -->
      <div class="mt-8 sm:mt-12 pt-5 border-t border-[#3A3F47]/20 flex flex-wrap items-center gap-2.5 sm:gap-3">
        <a
          v-for="item in quickDivisions"
          :key="item.key"
          :href="item.href"
          class="hero-gray-hover px-4 py-2 rounded-lg bg-[#E5E7EB]/85 border-2 border-[#4B5563]/35 text-[#26292E] text-xs sm:text-sm font-extrabold tracking-normal backdrop-blur-[2px] transition-all duration-200"
        >
          {{ t(item.key) }}
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Grayscale hover state */
.hero-gray-hover:hover {
  background-color: #3A3F47;
  background-image: var(--hover-bg);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-color: #26292E;
  color: #F5EFE6;
}

/* Mobile/tablet vertical fade into the marble background */
.hero-blend-ltr,
.hero-blend-rtl {
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.85) 28%, #000 55%);
  mask-image: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.85) 28%, #000 55%);
}

/* Desktop horizontal seamless dissolve into the marble pattern */
@media (min-width: 1024px) {
  /* English (LTR): fades smoothly from left (transparent over text) to right (solid villa) */
  .hero-blend-ltr {
    -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 22%, rgba(0, 0, 0, 0.92) 42%, #000 60%);
    mask-image: linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 22%, rgba(0, 0, 0, 0.92) 42%, #000 60%);
  }

  /* Arabic (RTL): fades smoothly from right (transparent over text) to left (solid villa) */
  .hero-blend-rtl {
    -webkit-mask-image: linear-gradient(to left, transparent 0%, rgba(0, 0, 0, 0.45) 22%, rgba(0, 0, 0, 0.92) 42%, #000 60%);
    mask-image: linear-gradient(to left, transparent 0%, rgba(0, 0, 0, 0.45) 22%, rgba(0, 0, 0, 0.92) 42%, #000 60%);
  }
}
</style>