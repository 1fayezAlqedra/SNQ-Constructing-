<script setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import hoverBgImg from '../../assets/Navbar/hover-bg.jpg';

import interlock1 from '../../assets/interlock/interlock.jpg';
import interlock2 from '../../assets/interlock/interlock2.jpg';
import interlock3 from '../../assets/interlock/interlock3.jpeg';
import interlock4 from '../../assets/interlock/interlock4.jpeg';
import interlock5 from '../../assets/interlock/interlock5.jpeg';
import interlock6 from '../../assets/interlock/interlock6.jpeg';

const emit = defineEmits(['select-interlock', 'view-more']);
const { t, locale } = useI18n();

// 'both' | 'basco' | 'interlock'
const activeTab = ref('both');

const divisionCards = [
  {
    id: 'basco',
    titleKey: 'bascoInterlock.divisions.basco.title',
    descKey: 'bascoInterlock.divisions.basco.desc',
    points: [
      'bascoInterlock.divisions.basco.points.0',
      'bascoInterlock.divisions.basco.points.1',
      'bascoInterlock.divisions.basco.points.2'
    ],
    icon: 'M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm4 0v12m8-12v12M4 12h16'
  },
  {
    id: 'interlock',
    titleKey: 'bascoInterlock.divisions.interlock.title',
    descKey: 'bascoInterlock.divisions.interlock.desc',
    points: [
      'bascoInterlock.divisions.interlock.points.0',
      'bascoInterlock.divisions.interlock.points.1',
      'bascoInterlock.divisions.interlock.points.2'
    ],
    icon: 'M4 5h7v7H4V5zm9 0h7v7h-7V5zM4 14h7v5H4v-5zm9 0h7v5h-7v-5z'
  }
];

const visibleDivisions = computed(() => {
  if (activeTab.value === 'both') return divisionCards;
  return divisionCards.filter((card) => card.id === activeTab.value);
});

const sampleItems = [
  { id: 'sample-1', nameAr: 'نموذج إنترلوك ١', nameEn: 'Interlock Sample 01', image: interlock1 },
  { id: 'sample-2', nameAr: 'نموذج إنترلوك ٢', nameEn: 'Interlock Sample 02', image: interlock2 },
  { id: 'sample-3', nameAr: 'نموذج إنترلوك ٣', nameEn: 'Interlock Sample 03', image: interlock3 },
  { id: 'sample-4', nameAr: 'نموذج إنترلوك ٤', nameEn: 'Interlock Sample 04', image: interlock4 },
  { id: 'sample-5', nameAr: 'نموذج إنترلوك ٥', nameEn: 'Interlock Sample 05', image: interlock5 },
  { id: 'sample-6', nameAr: 'نموذج إنترلوك ٦', nameEn: 'Interlock Sample 06', image: interlock6 }
];

const applications = [
  {
    key: 'driveways',
    icon: 'M8 17h8M8 17a2 2 0 11-4 0 2 2 0 014 0zm8 0a2 2 0 104 0 2 2 0 00-4 0zM4 11l1.5-4.5A2 2 0 017.4 5h9.2a2 2 0 011.9 1.5L20 11M4 11h16M4 11v6m16-6v6'
  },
  {
    key: 'walkways',
    icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7'
  },
  {
    key: 'courtyards',
    icon: 'M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01'
  }
];

function getItemName(item) {
  return locale.value === 'ar' ? item.nameAr : item.nameEn;
}
</script>

<template>
  <section
    id="interlock"
    aria-labelledby="basco-interlock-heading"
    :style="{
      '--hover-bg': `url(${hoverBgImg})`
    }"
    class="relative w-full py-16 sm:py-20 lg:py-24 bg-[#F5EFE6] text-[#4A2C18] border-t border-[#4A2C18]/15 overflow-x-clip"
  >
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Section Header -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5EFE6]/90 border-2 border-[#4A2C18]/25 mb-4">
            <span class="w-2 h-2 rounded-full bg-[#9A5B2A]" />
            <span class="text-xs sm:text-sm font-extrabold tracking-normal text-[#4A2C18]">
              {{ t('bascoInterlock.badge') }}
            </span>
          </div>

          <h2
            id="basco-interlock-heading"
            class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#4A2C18] leading-[1.35] lg:leading-[1.25] tracking-normal"
          >
            {{ t('bascoInterlock.title') }}
          </h2>

          <p class="mt-4 text-base sm:text-lg text-[#4A2C18]/90 leading-[1.75] font-bold tracking-normal">
            {{ t('bascoInterlock.description') }}
          </p>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <a
            href="#inquiry"
            class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#9A5B2A] hover:bg-[#7E481F] text-[#F5EFE6] font-extrabold text-sm sm:text-base tracking-normal shadow-md transition-all duration-200 whitespace-nowrap"
          >
            <span>{{ t('bascoInterlock.cta') }}</span>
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
            class="paving-dark-hover inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#F5EFE6]/85 border-2 border-[#4A2C18]/35 text-[#4A2C18] font-extrabold text-sm sm:text-base tracking-normal transition-all duration-200 whitespace-nowrap"
          >
            {{ t('bascoInterlock.secondaryCta') }}
          </a>
        </div>
      </div>

      <!-- Filter Pills: Both / Basco / Interlock -->
      <div class="mt-9 flex flex-wrap items-center gap-2.5">
        <button
          v-for="tab in ['both', 'basco', 'interlock']"
          :key="tab"
          type="button"
          @click="activeTab = tab"
          :class="[
            'px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold tracking-normal border-2 transition-all duration-200 cursor-pointer',
            activeTab === tab
              ? 'bg-[#9A5B2A] text-[#F5EFE6] border-[#9A5B2A] shadow-sm'
              : 'paving-dark-hover bg-[#F5EFE6]/85 text-[#4A2C18] border-[#4A2C18]/30'
          ]"
        >
          {{ t(`bascoInterlock.tabs.${tab}`) }}
        </button>
      </div>

      <!-- Dual Division Cards: Basco & Interlock -->
      <div
        :class="[
          'mt-6 grid gap-6',
          visibleDivisions.length > 1 ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-4xl mx-auto'
        ]"
      >
        <article
          v-for="div in visibleDivisions"
          :key="div.id"
          class="paving-dark-hover group rounded-2xl bg-[#F5EFE6]/90 border-2 border-[#4A2C18]/25 p-6 sm:p-8 transition-all duration-300 shadow-xs"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="w-12 h-12 rounded-xl bg-[#9A5B2A] group-hover:bg-[#C87D3E] text-[#F5EFE6] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" :d="div.icon" />
              </svg>
            </div>

            <span class="px-3 py-1 rounded-full bg-[#4A2C18]/10 group-hover:bg-[#F5EFE6]/15 text-xs font-extrabold text-[#9A5B2A] group-hover:text-[#E2A979] transition-colors duration-200">
              {{ div.id === 'basco' ? 'BASCO' : 'INTERLOCK' }}
            </span>
          </div>

          <h3 class="mt-5 text-xl sm:text-2xl font-extrabold text-[#4A2C18] group-hover:text-[#F5EFE6] leading-[1.35] tracking-normal transition-colors duration-200">
            {{ t(div.titleKey) }}
          </h3>

          <p class="mt-2.5 text-sm sm:text-base text-[#4A2C18]/90 group-hover:text-[#F5EFE6]/90 leading-[1.75] font-bold tracking-normal transition-colors duration-200">
            {{ t(div.descKey) }}
          </p>

          <ul class="mt-5 space-y-2.5 pt-4 border-t border-[#4A2C18]/15 group-hover:border-[#F5EFE6]/15">
            <li
              v-for="pointKey in div.points"
              :key="pointKey"
              class="flex items-start gap-2.5 text-xs sm:text-sm font-extrabold text-[#4A2C18]/90 group-hover:text-[#F5EFE6]/90 tracking-normal transition-colors duration-200"
            >
              <span class="mt-0.5 w-4 h-4 rounded-full bg-[#9A5B2A] group-hover:bg-[#C87D3E] text-[#F5EFE6] flex items-center justify-center shrink-0 transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span>{{ t(pointKey) }}</span>
            </li>
          </ul>
        </article>
      </div>

      <!-- Curated Sample Showcase (6 Samples - 3x2) -->
      <div class="mt-9 sm:mt-11 max-w-5xl mx-auto rounded-2xl bg-[#F5EFE6]/90 border-2 border-[#4A2C18]/25 p-5 sm:p-7 shadow-xs">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-[#4A2C18]/15">
          <div>
            <span class="block text-sm sm:text-base font-extrabold text-[#4A2C18]">
              {{ locale === 'ar' ? 'عينة مختارة من النماذج' : 'Selected Sample Finishes' }}
            </span>
            <span class="block mt-0.5 text-xs font-bold text-[#4A2C18]/75">
              {{
                locale === 'ar'
                  ? 'نماذج توضيحية من خياراتنا، وتتوفر لدينا تشكيلة أوسع من الأشكال والألوان'
                  : 'A brief preview of our finishes—a wider range of patterns and colors is available'
              }}
            </span>
          </div>

          <span class="inline-flex items-center self-start sm:self-center px-3 py-1 rounded-full bg-[#4A2C18]/10 text-xs font-extrabold text-[#9A5B2A] shrink-0">
            {{ locale === 'ar' ? 'عينة توضيحية' : 'Sample Preview' }}
          </span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
          <button
            v-for="item in sampleItems"
            :key="item.id"
            type="button"
            @click="emit('select-interlock', item)"
            :aria-label="getItemName(item)"
            class="group relative aspect-[4/3] w-full rounded-xl overflow-hidden border-2 border-[#4A2C18]/25 hover:border-[#9A5B2A] shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer focus:outline-none text-start"
          >
            <img
              :src="item.image"
              :alt="getItemName(item)"
              class="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />

            <span
              aria-hidden="true"
              class="absolute inset-0 bg-gradient-to-t from-[#241309]/90 via-[#241309]/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            />

            <div class="relative z-10 h-full p-3 sm:p-4 flex flex-col justify-end opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
              <span class="text-xs sm:text-sm font-extrabold text-[#F5EFE6] leading-snug">
                {{ getItemName(item) }}
              </span>
            </div>
          </button>
        </div>

        <div class="mt-7 flex justify-center">
          <button
            type="button"
            @click="emit('view-more', activeTab)"
            class="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#9A5B2A] hover:bg-[#7E481F] text-[#F5EFE6] font-extrabold text-sm tracking-normal shadow-md transition-all duration-200 cursor-pointer"
          >
            <span>{{ locale === 'ar' ? 'عرض جميع النماذج' : 'View Full Catalog' }}</span>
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

      <!-- Shared Paving Applications -->
      <div class="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        <article
          v-for="app in applications"
          :key="app.key"
          class="paving-dark-hover group rounded-2xl bg-[#F5EFE6]/90 border-2 border-[#4A2C18]/25 p-6 sm:p-7 transition-all duration-300 shadow-xs"
        >
          <div class="w-12 h-12 rounded-xl bg-[#9A5B2A] group-hover:bg-[#C87D3E] text-[#F5EFE6] flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" :d="app.icon" />
            </svg>
          </div>

          <h3 class="text-lg sm:text-xl font-extrabold text-[#4A2C18] group-hover:text-[#F5EFE6] leading-[1.4] tracking-normal transition-colors duration-200">
            {{ t(`bascoInterlock.applications.${app.key}.title`) }}
          </h3>

          <p class="mt-2.5 text-sm sm:text-[15px] text-[#4A2C18]/90 group-hover:text-[#F5EFE6]/90 leading-[1.75] font-bold tracking-normal transition-colors duration-200">
            {{ t(`bascoInterlock.applications.${app.key}.desc`) }}
          </p>
        </article>
      </div>

      <!-- Specifications Bar -->
      <div class="mt-10 pt-6 border-t border-[#4A2C18]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span class="text-sm font-extrabold text-[#4A2C18] tracking-normal">
          {{ t('bascoInterlock.specsTitle') }}:
        </span>

        <div class="flex flex-wrap items-center gap-2.5">
          <span
            v-for="spec in $tm('bascoInterlock.specs')"
            :key="spec"
            class="paving-dark-hover px-3.5 py-1.5 rounded-lg bg-[#F5EFE6]/90 border-2 border-[#4A2C18]/25 text-xs sm:text-sm font-extrabold text-[#4A2C18] hover:text-[#F5EFE6] tracking-normal transition-all duration-200"
          >
            {{ spec }}
          </span>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
/* Dark hover overlay over hover background with light beige text */
.paving-dark-hover:hover {
  background-color: #241309;
  background-image: linear-gradient(rgba(36, 19, 9, 0.82), rgba(36, 19, 9, 0.82)), var(--hover-bg);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-color: #9A5B2A;
  color: #F5EFE6;
}
</style>