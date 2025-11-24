<script setup>
import { useWindowScroll } from '@vueuse/core'
import { computed } from 'vue'

const props = defineProps({
  installStatus: String
})

defineEmits(['get'])

const { y } = useWindowScroll()
const isScrolled = computed(() => y.value > 20)
</script>

<template>
  <header 
    class="fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b"
    :class="[
      isScrolled 
        ? 'bg-white/80 dark:bg-[#1c1c1e]/80 border-zinc-200 dark:border-zinc-800/50 h-[52px] backdrop-blur-md' 
        : 'bg-transparent border-transparent h-[52px]'
    ]"
  >
    <div class="max-w-3xl mx-auto px-5 h-full flex items-center justify-between">
      <!-- Back Button -->
      <!-- Back Button Removed -->
      <div class="w-6"></div>

      <!-- Center App Icon (Visible on scroll) -->
      <div 
        class="flex items-center gap-2 transition-all duration-300 transform"
        :class="isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'"
      >
        <img 
          src="https://play-lh.googleusercontent.com/8ddL1kuoNUB5vUvgDVjYY3_6HwQcrg1K2fd_R8soD-e2QYj8fT9cfhfh3G0JjRUc" 
          alt="App Icon" 
          class="w-7 h-7 rounded-[7px] border border-zinc-200 dark:border-zinc-700"
        />
      </div>

      <!-- Get Button (Visible on scroll) -->
      <button 
        @click="$emit('get')"
        class="font-bold rounded-full text-[13px] transition-all duration-300 flex items-center justify-center overflow-hidden relative h-[28px]"
        :class="[
          isScrolled ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none',
          installStatus === 'open' 
            ? 'bg-zinc-100 dark:bg-zinc-800 text-[#0a84ff] px-4' 
            : (installStatus === 'loading' || installStatus === 'installing')
              ? 'bg-transparent w-[28px]'
              : 'bg-[#0a84ff] text-white px-5 active:scale-95'
        ]"
      >
        <span v-if="installStatus === 'idle'">Get</span>
        <span v-else-if="installStatus === 'open'">Open</span>
        <span v-else-if="installStatus === 'installing'" class="absolute inset-0 flex items-center justify-center">
           <svg class="animate-spin h-4 w-4 text-zinc-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
             <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
             <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
           </svg>
        </span>
        <span v-else-if="installStatus === 'loading'" class="absolute inset-0 flex items-center justify-center">
           <svg class="animate-spin h-4 w-4 text-zinc-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
             <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
             <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
           </svg>
        </span>
      </button>
    </div>
  </header>
</template>
