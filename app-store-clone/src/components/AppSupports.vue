<script setup>
import { inject, computed } from 'vue'

const secondaryData = inject('secondaryData')
const supports = computed(() => secondaryData.value?.supports || [])
</script>

<template>
  <div class="py-4 border-b border-zinc-200 dark:border-zinc-800/50 mx-5">
    <h2 class="text-[22px] font-bold text-black dark:text-white mb-4">Supports</h2>
    
    <div class="flex flex-col gap-0">
      <div 
        v-for="(item, index) in supports" 
        :key="index" 
        class="flex items-center gap-3 py-3 border-b border-zinc-100 dark:border-zinc-800 last:border-0"
      >
        <component :is="item.icon" class="w-6 h-6 text-zinc-400 dark:text-zinc-500" />
        <span class="text-[15px] text-black dark:text-white font-medium">{{ item.label }}</span>
      </div>
    </div>
  </div>
</template>
