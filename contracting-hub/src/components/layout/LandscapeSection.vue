<script setup>
import { ref, onBeforeUnmount } from 'vue';
import { useI18n } from 'vue-i18n';
import bgPatternImg from '../../assets/Navbar/bg-img.jpg';
import hoverBgImg from '../../assets/Navbar/hover-bg.jpg';

import land1 from '../../assets/landscape/land1.jpeg';
import land2 from '../../assets/landscape/land2.jpeg';
import land3 from '../../assets/landscape/land3.jpeg';
import land4 from '../../assets/landscape/land4.jpeg';
import land5 from '../../assets/landscape/land5.jpeg';

const emit = defineEmits(['select-landscape', 'view-more']);
const { t, locale } = useI18n();

const activeItemId = ref(null);
const activePillarKey = ref(null);
let itemTimer = null;
let pillarTimer = null;

function isTouchDevice() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;
}

function handleItemClick(item) {
  if (isTouchDevice()) {
    activeItemId.value = item.id;
    clearTimeout(itemTimer);
    itemTimer = setTimeout(() => {
      activeItemId.value = null;
    }, 1200);
  }
  emit('select-landscape', item);
}

function handlePillarTap(key) {
  if (!isTouchDevice()) return;
  activePillarKey.value = key;
  clearTimeout(pillarTimer);
  pillarTimer = setTimeout(() => {
    activePillarKey.value = null;
  }, 1200);
}

const galleryItems = [
  {
    id: 'land-1',
    key: 'land1',
    image: land1,
    gridClass: 'col-span-2 lg:col-span-2 lg:row-span-2 aspect-[16/10] lg:aspect-auto lg:min-h-[420px]'
  },
  {
    id: 'land-2',
    key: 'land2',
    image: land2,
    gridClass: 'col-span-1 aspect-[4/3] lg:aspect-auto lg:min-h-[200px]'
  },
  {
    id: 'land-3',
    key: 'land3',
    image: land3,
    gridClass: 'col-span-1 aspect-[4/3] lg:aspect-auto lg:min-h-[200px]'
  },
  {
    id: 'land-4',
    key: 'land4',
    image: land4,
    gridClass: 'col-span-1 aspect-[4/3] lg:aspect-auto lg:min-h-[200px]'
  },
  {
    id: 'land-5',
    key: 'land5',
    image: land5,
    gridClass: 'col-span-1 aspect-[4/3] lg:aspect-auto lg:min-h-[200px]'
  }
];

const pillars = [
  {
    key: 'planning',
    icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7'
  },
  {
    key: 'irrigation',
    icon: 'M12 3c-4.97 4.97-7 8.48-7 11.5a7 7 0 0014 0c0-3.02-2.03-6.53-7-11.5z'
  },
  {
    key: 'lighting',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
  }
];

onBeforeUnmount(() => {
  clearTimeout(itemTimer);
  clearTimeout(pillarTimer);
});
</script>

<template>
  <section
    id="landscape"
    aria-labelledby="landscape-heading"
    :style="{
      backgroundImage: `url(${bgPatternImg})`,
      '--site-bg': `url(${bgPatternImg})`,
      '--hover-bg': `url(${hoverBgImg})`
    }"
    class="relative w-full py-16 sm:py-20 lg:py-24 bg-repeat bg-[length:380px_380px] sm:bg-[length:460px_460px] bg-top text-[#26292E] border-t border-[#3A3F47]/15 overflow-x-clip"
  >
    <!-- Soft light wash matching MarbleSection -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[#F5EFE6]/10" />

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5E7EB]/85 border-2 border-[#3A3F47]/35 mb-4">
            <span class="w-2 h-2 rounded-full bg-[#4B5563]" />
            <span class="text-xs sm:text-sm font-extrabold tracking-normal text-[#26292E]">
              {{ t('landscape.badge') }}
            </span>
          </div>

          <h2
            id="landscape-heading"
            class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#26292E] leading-[1.35] lg:leading-[1.25] tracking-normal"
          >
            {{ t('landscape.title') }}
          </h2>

          <p class="mt-4 text-base sm:text-lg text-[#3A3F47] leading-[1.75] font-bold tracking-normal">
            {{ t('landscape.description') }}
          </p>
        </div>

        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <a
            href="#inquiry"
            class="tap-safe inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#4B5563] hover:bg-[#374151] active:bg-[#26292E] text-[#F9FAFB] font-extrabold text-sm sm:text-base border border-[#26292E]/40 shadow-md transition-all duration-200 whitespace-nowrap"
          >
            <span>{{ t('landscape.primaryCta') }}</span>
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

          <a
            href="#projects"
            class="landscape-gray-hover tap-safe inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#E5E7EB]/85 border-2 border-[#4B5563]/40 text-[#26292E] font-extrabold text-sm sm:text-base transition-all duration-200 whitespace-nowrap"
          >
            {{ t('landscape.secondaryCta') }}
          </a>
        </div>
      </div>

      <!-- 5-Photo Bento Gallery -->
      <div class="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <button
          v-for="item in galleryItems"
          :key="item.id"
          type="button"
          @click="handleItemClick(item)"
          :class="[
            item.gridClass,
            'land-tile tap-safe group relative w-full rounded-2xl overflow-hidden border-2 border-[#3A3F47]/35 text-start cursor-pointer focus:outline-none shadow-lg',
            activeItemId === item.id ? 'is-land-active border-[#E5E7EB]' : ''
          ]"
        >
          <img
            :src="item.image"
            :alt="t(`landscape.gallery.${item.key}.name`)"
            class="land-img absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500"
          />

          <span
            aria-hidden="true"
            class="absolute inset-0 bg-gradient-to-t from-[#111317]/90 via-[#111317]/25 to-transparent"
          />

          <div class="relative z-10 h-full p-4 sm:p-5 flex flex-col justify-between">
            <span class="self-start px-3 py-1 rounded-full bg-[#181A1F]/80 backdrop-blur-xs border border-[#E5E7EB]/20 text-[11px] font-extrabold text-[#E5E7EB]">
              {{ t(`landscape.gallery.${item.key}.tag`) }}
            </span>

            <div>
              <span class="block text-sm sm:text-lg font-extrabold text-[#F9FAFB] leading-snug">
                {{ t(`landscape.gallery.${item.key}.name`) }}
              </span>
            </div>
          </div>
        </button>
      </div>

      <!-- 3 Pillars Cards (Dark default -> Light hover/tap matching MarbleSection) -->
      <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        <article
          v-for="pillar in pillars"
          :key="pillar.key"
          @pointerdown="handlePillarTap(pillar.key)"
          :class="[
            'landscape-card-surface tap-safe group rounded-2xl border-2 p-6 transition-all duration-300 shadow-sm cursor-pointer',
            activePillarKey === pillar.key ? 'is-card-active border-[#3A3F47]' : 'border-[#4B5563]/45'
          ]"
        >
          <div class="pillar-icon w-11 h-11 rounded-xl bg-[#6B7280] text-[#111214] flex items-center justify-center mb-4 transition-all duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" :d="pillar.icon" />
            </svg>
          </div>

          <h3 class="pillar-title text-base sm:text-lg font-extrabold text-[#F9FAFB] transition-colors duration-200">
            {{ t(`landscape.pillars.${pillar.key}.title`) }}
          </h3>

          <p class="pillar-desc mt-2 text-sm text-[#E5E7EB] leading-relaxed font-bold transition-colors duration-200">
            {{ t(`landscape.pillars.${pillar.key}.desc`) }}
          </p>
        </article>
      </div>

      <!-- View More Button -->
      <div class="mt-8 flex justify-center">
        <button
          type="button"
          @click="emit('view-more', 'landscape')"
          class="tap-safe inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#4B5563] hover:bg-[#374151] active:bg-[#26292E] text-[#F9FAFB] font-extrabold text-sm border border-[#26292E]/40 shadow-md transition-all duration-200 cursor-pointer"
        >
          <span>{{ t('landscape.viewMore') }}</span>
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
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tap-safe {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

/* Default card state: dark background image with light text */
.landscape-card-surface {
  position: relative;
  background-image: var(--hover-bg);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-color: #181A1F;
  color: #F9FAFB;
}

/* Shared active/hover surface (Light background with dark text) */
.landscape-card-surface.is-card-active {
  background-image: var(--site-bg);
  background-repeat: repeat;
  background-size: 420px 420px;
  background-position: top center;
  background-color: #E5E7EB;
  border-color: #3A3F47;
  color: #26292E;
}

.landscape-card-surface.is-card-active .pillar-icon {
  background-color: #374151;
  color: #F9FAFB;
  transform: scale(1.05);
}

.landscape-card-surface.is-card-active .pillar-title {
  color: #26292E;
}

.landscape-card-surface.is-card-active .pillar-desc {
  color: #3A3F47;
}

.land-tile.is-land-active .land-img {
  transform: scale(1.05);
}

@media (hover: hover) and (pointer: fine) {
  .land-tile:hover {
    border-color: #4B5563;
  }

  .land-tile:hover .land-img {
    transform: scale(1.06);
  }

  .landscape-card-surface:hover {
    background-image: var(--site-bg);
    background-repeat: repeat;
    background-size: 420px 420px;
    background-position: top center;
    background-color: #E5E7EB;
    border-color: #3A3F47;
    color: #26292E;
  }

  .landscape-card-surface:hover .pillar-icon {
    background-color: #374151;
    color: #F9FAFB;
    transform: scale(1.05);
  }

  .landscape-card-surface:hover .pillar-title {
    color: #26292E;
  }

  .landscape-card-surface:hover .pillar-desc {
    color: #3A3F47;
  }

  .landscape-gray-hover:hover {
    background-color: #3A3F47;
    background-image: var(--hover-bg);
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    border-color: #26292E;
    color: #F3F4F6;
  }
}
</style>