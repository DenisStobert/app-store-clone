<script setup>
import { ref, inject, computed } from 'vue'

defineProps({
  installStatus: String
})

const emit = defineEmits(['get'])

const showEvent = ref(false)

// Get secondary data from parent
const secondaryData = inject('secondaryData')
const isSecondaryDataLoaded = inject('isSecondaryDataLoaded')

// Use events data from secondary bundle
const eventsData = computed(() => secondaryData.value?.events || null)
</script>

<template>
  <!-- Loading skeleton -->
  <div v-if="!eventsData" class="py-4 border-b border-zinc-200 dark:border-zinc-800/50 mx-5">
    <div class="h-6 w-48 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-4"></div>
    <div class="h-64 bg-zinc-100 dark:bg-zinc-800/50 rounded-2xl animate-pulse"></div>
  </div>

  <!-- Actual content -->  
  <div v-else class="py-4 border-b border-zinc-200 dark:border-zinc-800/50 mx-5">
    <div class="flex items-center justify-between mb-3">
      <h2 class="text-[22px] font-bold text-black dark:text-white">Events</h2>
      <button class="text-[#0a84ff] text-[17px] active:opacity-50">See All</button>
    </div>

    <!-- Event Card -->
    <div 
      class="relative w-full aspect-[4/5] rounded-[22px] overflow-hidden shadow-lg cursor-pointer active:scale-95 transition-transform"
      @click="showEvent = true"
    >
        <img 
          :src="eventsData.image" 
          class="absolute inset-0 w-full h-full object-cover"
        />
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"></div>
      
      <div class="absolute bottom-5 left-5 right-5">
        <span class="text-[11px] font-bold text-blue-400 uppercase mb-1 block">{{ eventsData.subtitle }}</span>
        <h3 class="text-[22px] font-bold text-white leading-tight mb-2">{{ eventsData.title }}</h3>
        <p class="text-[15px] text-zinc-300 line-clamp-2">{{ eventsData.description }}</p>
      </div>
    </div>

    <!-- Full Screen Event Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-500 cubic-bezier(0.32, 0.72, 0, 1)"
        enter-from-class="translate-y-full"
        enter-to-class="translate-y-0"
        leave-active-class="transition duration-300 ease-in"
        leave-from-class="translate-y-0"
        leave-to-class="translate-y-full"
      >
        <div 
          v-if="showEvent" 
          class="fixed inset-0 z-[100] bg-white dark:bg-[#1c1c1e] overflow-y-auto"
        >
          <!-- Close Button -->
          <button 
            @click="showEvent = false"
            class="fixed top-4 right-4 z-[110] w-9 h-9 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>

          <!-- Hero Image -->
          <div class="relative h-[50vh]">
            <img 
              :src="eventsData.image" 
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-white dark:to-[#1c1c1e]"></div>
            
            <div class="absolute bottom-10 left-5 right-5">
               <span class="text-[13px] font-bold text-blue-400 uppercase mb-2 block shadow-black drop-shadow-md">{{ eventsData.subtitle }}</span>
               <h1 class="text-[34px] font-bold text-white leading-tight shadow-black drop-shadow-md">{{ eventsData.title }}</h1>
            </div>
          </div>

          <!-- Content -->
          <div class="px-5 pb-20">
            <p class="text-[17px] leading-relaxed text-zinc-900 dark:text-zinc-100 mb-6 whitespace-pre-line">
              {{ eventsData.details }}
            </p>
            
            <button 
              class="w-full h-[50px] bg-[#0a84ff] rounded-[14px] text-white font-bold text-[17px] active:scale-95 transition-transform"
              @click="emit('get')"
            >
              Play Now
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
