<script setup>
import { ref } from 'vue'
import { criticalData } from '../data/appData.critical'

defineProps({
  installStatus: String
})

defineEmits(['get', 'open'])
</script>

<template>
  <div class="pt-12 px-5 pb-0">
    <!-- App Header -->
    <div class="flex items-start justify-between mb-6">
      <!-- App Icon -->
      <div class="flex gap-4">
        <img 
          :src="criticalData.header.icon" 
          alt="App Icon" 
          fetchpriority="high"
          class="w-[118px] h-[118px] rounded-[26px] shadow-sm border border-black/5 dark:border-white/10"
        />
        
        <div class="flex flex-col pt-1">
          <h1 class="text-[22px] font-bold leading-tight mb-1">{{ criticalData.header.title }}</h1>
          <p class="text-[15px] text-zinc-500 dark:text-zinc-400 mb-4">{{ criticalData.header.publisher }}</p>
          
          <div class="flex gap-3 items-center">
            <button 
              class="font-bold text-[15px] px-6 py-[6px] rounded-full active:opacity-70 transition-all min-w-[72px]"
              :class="[
                installStatus === 'idle' 
                  ? 'bg-[#0a84ff] text-white' 
                  : 'bg-zinc-100 dark:bg-zinc-800 text-[#0a84ff]'
              ]"
              @click="$emit('get')"
            >
              <span v-if="installStatus === 'idle'">GET</span>
              <span v-else-if="installStatus === 'loading'" class="block w-4 h-4 border-2 border-zinc-500/30 border-t-zinc-500 rounded-full animate-spin mx-auto"></span>
              <span v-else-if="installStatus === 'installing'" class="block w-4 h-4 border-2 border-zinc-500/30 border-t-zinc-500 rounded-full animate-spin mx-auto"></span>
              <span v-else>OPEN</span>
            </button>
            
            <div class="flex flex-col">
              <span class="text-[10px] font-medium text-zinc-400">In-App</span>
              <span class="text-[10px] font-medium text-zinc-400">Purchases</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Share Button (Right Edge) -->
      <button class="w-8 h-8 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-[#0a84ff] self-end mb-1">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
      </button>
    </div>
  </div>
</template>
