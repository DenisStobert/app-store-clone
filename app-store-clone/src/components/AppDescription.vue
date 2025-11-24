<script setup>
import { ref } from 'vue'
import { criticalData } from '../data/appData.critical'

const isExpanded = ref(false)
</script>

<template>
  <div class="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800/50">
    <div class="relative">
      <p 
        class="text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100 transition-all duration-300 whitespace-pre-line"
        :class="isExpanded ? '' : 'line-clamp-3'"
      >
        {{ criticalData.description }}
      </p>
      <div 
        v-if="!isExpanded"
        class="absolute bottom-0 right-0 pl-12 pr-0 bg-gradient-to-l from-white via-white to-transparent dark:from-black dark:via-black h-[1.5em] flex items-center"
      >
        <button 
          @click="isExpanded = true"
          class="text-[#0a84ff] text-[15px] font-medium active:opacity-50 bg-white dark:bg-black pl-1"
        >
          more
        </button>
      </div>
    </div>
  </div>
</template>
