<script setup>
import { ref, defineAsyncComponent, onMounted, provide } from 'vue'
import { criticalData } from '../data/appData.critical'
import { useSecondaryData } from '../data/useSecondaryData'
import TheHeader from './TheHeader.vue'
import AppHero from './AppHero.vue'
import InfoScroll from './InfoScroll.vue'
import ScreenshotGallery from './ScreenshotGallery.vue'
import AppDescription from './AppDescription.vue'
import ThemeManager from './ThemeManager.vue'

// Lazy load below-the-fold components
const AppEvents = defineAsyncComponent(() => import('./AppEvents.vue'))
const RatingsReviews = defineAsyncComponent(() => import('./RatingsReviews.vue'))
const WhatsNew = defineAsyncComponent(() => import('./WhatsNew.vue'))
const AppSubscriptions = defineAsyncComponent(() => import('./AppSubscriptions.vue'))
const AppPrivacy = defineAsyncComponent(() => import('./AppPrivacy.vue'))
const AppInformation = defineAsyncComponent(() => import('./AppInformation.vue'))
const AppSupports = defineAsyncComponent(() => import('./AppSupports.vue'))
const YouMightAlsoLike = defineAsyncComponent(() => import('./YouMightAlsoLike.vue'))
const TheFooter = defineAsyncComponent(() => import('./TheFooter.vue'))

// Progressive data loading
const secondaryData = ref(null)
const isSecondaryDataLoading = ref(false)
const isSecondaryDataLoaded = ref(false)
const isReady = ref(false)

// Provide data to child components
provide('criticalData', criticalData)
provide('secondaryData', secondaryData)
provide('isSecondaryDataLoaded', isSecondaryDataLoaded)

// Load secondary data after initial paint
onMounted(async () => {
  // 1. Allow initial render (Hero + Gallery) to complete
  await new Promise(resolve => requestAnimationFrame(resolve))
  
  // 2. IMMEDIATELY render the rest
  isReady.value = true
  
  // 3. Fetch heavy data immediately
  isSecondaryDataLoading.value = true
  try {
    secondaryData.value = await useSecondaryData()
    isSecondaryDataLoaded.value = true
  } catch (error) {
    console.error('Failed to load secondary data:', error)
  } finally {
    isSecondaryDataLoading.value = false
  }
})

// Lifted state for "Get" button
const installStatus = ref('idle') // 'idle', 'loading', 'installing', 'open'

const handleGet = () => {
  if (installStatus.value === 'open') return
  
  installStatus.value = 'loading'
  
  setTimeout(() => {
    installStatus.value = 'installing'
    
    setTimeout(() => {
      installStatus.value = 'open'
    }, 2000)
  }, 1500)
}
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-black text-black dark:text-white pb-20 transition-colors duration-300 font-sans selection:bg-blue-500/30">
    <TheHeader :installStatus="installStatus" @get="handleGet" />
    
    <main class="relative z-10 max-w-3xl mx-auto overflow-x-hidden">
      <AppHero :installStatus="installStatus" @get="handleGet" />
      
      <div class="space-y-1">
        <InfoScroll />
        <ScreenshotGallery />
        
        <!-- Defer loading of non-critical components -->
        <div v-if="isReady">
          <AppDescription />
          <AppEvents :installStatus="installStatus" @get="handleGet" />
          <RatingsReviews />
          <WhatsNew />
          <AppSubscriptions />
          <AppPrivacy />
          <AppInformation />
          <AppSupports />
          <YouMightAlsoLike />
          <TheFooter />
        </div>
      </div>
    </main>

    <ThemeManager />
  </div>
</template>

<style>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.6s ease-out forwards;
}
</style>
