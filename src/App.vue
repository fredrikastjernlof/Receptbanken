<script setup>
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import AppBanner from './components/AppBanner.vue'
</script>

<template>
  <div class="d-flex flex-column min-vh-100">
    <AppHeader />
    <AppBanner />
    <div class="flex-grow-1">
      <RouterView />
    </div>
    <AppFooter />
  </div>
</template>