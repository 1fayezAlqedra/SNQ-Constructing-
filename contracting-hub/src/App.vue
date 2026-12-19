<script setup>
import Navbar from "./components/layout/Navbar.vue";
import HeroSection from "./components/layout/HeroSection.vue";
import AboutSection from "./components/layout/AboutSection.vue";
import MarbleSection from "./components/layout/MarbleSection.vue";
import pasco from "./components/layout/BascoInterlockSection.vue";
import Landscape from "./components/layout/LandscapeSection.vue";
import contact from "./components/layout/ContactSection.vue";
import appFooter from "./components/layout/AppFooter.vue";

</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#FAF6F0] text-[#4A2C18]">
    <Navbar />
    <main class="flex-1">
      <HeroSection />
      <AboutSection />
      <MarbleSection />
      <pasco />
      <Landscape />
      <contact />
      <appFooter />
    </main>
  </div>
</template>
