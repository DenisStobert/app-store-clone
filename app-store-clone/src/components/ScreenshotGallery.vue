<script setup>
import { ref, onMounted } from 'vue'
import { criticalData } from '../data/appData.critical'
import { loadSecondaryData } from '../data/dataLoader'
import { galleryData } from '../data/galleryData'

// Start with critical (first) screenshot
const screenshots = ref([...criticalData.gallery])
const isLoadingMore = ref(false)
const allLoaded = ref(false)

const selectedImage = ref(null)
const imageContainer = ref(null)
const transitionName = ref('slide-right')

// Load remaining screenshots after initial render
onMounted(async () => {
  // Small delay to prioritize initial paint
  await new Promise(resolve => setTimeout(resolve, 100))
  
  isLoadingMore.value = true
  try {
    const secondary = await loadSecondaryData()
    screenshots.value = [...criticalData.gallery, ...secondary.galleryRest]
    allLoaded.value = true
  } catch (error) {
    console.error('Failed to load additional screenshots:', error)
  } finally {
    isLoadingMore.value = false
  }
})

const nextImage = () => {
  if (selectedImage.value < screenshots.length - 1) {
    transitionName.value = 'slide-left'
    selectedImage.value++
  }
}

const prevImage = () => {
  if (selectedImage.value > 0) {
    transitionName.value = 'slide-right'
    selectedImage.value--
  }
}

const touchStart = ref(0)
const touchEnd = ref(0)

const onTouchStart = (e) => {
  touchStart.value = e.changedTouches[0].screenX
}

const onTouchEnd = (e) => {
  touchEnd.value = e.changedTouches[0].screenX
  handleSwipe()
}

const handleSwipe = () => {
  if (touchStart.value - touchEnd.value > 50) {
    nextImage()
  }
  if (touchEnd.value - touchStart.value > 50) {
    prevImage()
  }
}

const openImage = (index) => {
  selectedImage.value = index
}

const closeImage = () => {
  selectedImage.value = null
}
</script>

<template>
  <div class="border-b border-zinc-200 dark:border-zinc-800/50 pb-6">
    <div class="overflow-x-auto no-scrollbar px-5 flex gap-4 snap-x min-h-[392px]">
      <div 
        v-for="(src, index) in screenshots" 
        :key="index"
        class="flex-none w-[220px] h-[392px] rounded-[22px] overflow-hidden relative snap-center cursor-pointer active:scale-95 transition-transform bg-zinc-100 dark:bg-zinc-800/30"
        @click="openImage(index)"
      >
        <img 
          :src="src" 
          :loading="index === 0 ? 'eager' : 'lazy'"
          :fetchpriority="index === 0 ? 'high' : 'auto'"
          class="w-full h-full object-cover" 
          :class="{ 'animate-pulse': isLoadingMore && index > 0 }"
        />
      </div>
      
      <!-- Loading skeleton for additional screenshots -->
      <div 
        v-if="isLoadingMore"
        v-for="n in 2"
        :key="`loading-${n}`"
        class="flex-none w-[220px] h-[392px] rounded-[22px] overflow-hidden bg-zinc-100 dark:bg-zinc-800/30 animate-pulse snap-center"
      >
        <div class="w-full h-full bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-700 dark:to-zinc-800"></div>
      </div>
    </div>
    
    <div class="px-5 flex items-center gap-2 mt-4 text-zinc-400 dark:text-zinc-500">
       <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
       <span class="text-[12px] font-medium">iPhone</span>
    </div>

    <!-- Fullscreen Viewer -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div 
          v-if="selectedImage !== null"
          class="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center"
          @click="closeImage"
        >
          <div 
            class="relative w-full h-full flex items-center justify-center p-5 overflow-hidden" 
            ref="imageContainer"
            @touchstart="onTouchStart"
            @touchend="onTouchEnd"
          >
            <Transition :name="transitionName" mode="out-in">
              <img 
                :key="selectedImage"
                :src="screenshots[selectedImage]" 
                class="max-w-full max-h-full rounded-[22px] shadow-2xl absolute"
                @click.stop
              />
            </Transition>
            
            <button 
              @click="closeImage"
              class="absolute top-5 right-5 w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-zinc-700 transition-colors z-20"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            <!-- Navigation Dots -->
            <div class="absolute bottom-10 left-0 right-0 flex justify-center gap-2 z-20">
              <div 
                v-for="(_, idx) in screenshots" 
                :key="idx"
                class="w-2 h-2 rounded-full transition-colors"
                :class="idx === selectedImage ? 'bg-white' : 'bg-white/20'"
              ></div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.3s ease-out;
}

.slide-left-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.slide-right-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.slide-right-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
