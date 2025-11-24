<script setup>
import { criticalData } from '../data/appData.critical'

const items = criticalData.infoScroll
</script>

<template>
  <div class="border-t border-zinc-200 dark:border-zinc-800/50 pt-4 pb-4">
    <div class="overflow-x-auto no-scrollbar px-5 flex gap-0 snap-x">
      <div 
        v-for="(item, index) in items" 
        :key="index"
        class="flex-none pr-4 border-r border-zinc-200 dark:border-zinc-800/50 last:border-0 pl-4 first:pl-6 snap-start"
      >
        <div class="flex flex-col min-w-[60px] items-center">
          <span class="text-[10px] font-medium text-zinc-400 dark:text-zinc-500 mb-1 uppercase tracking-wide">{{ item.label }}</span>
          
          <div v-if="item.type === 'rating'" class="flex flex-col items-center">
            <span class="text-[22px] font-bold text-zinc-500 dark:text-zinc-400 leading-none mb-1">{{ item.value }}</span>
            <div class="flex text-[10px] text-zinc-500 dark:text-zinc-400">★★★★☆</div>
          </div>
          
          <div v-else-if="item.type === 'age'" class="flex flex-col items-center">
            <span class="text-[22px] font-bold text-zinc-500 dark:text-zinc-400 leading-none mb-1">{{ item.value }}</span>
            <span class="text-[12px] text-zinc-400 dark:text-zinc-500">{{ item.sub }}</span>
          </div>
          
          <div v-else-if="item.type === 'chart'" class="flex flex-col items-center">
            <span class="text-[22px] font-bold text-zinc-500 dark:text-zinc-400 leading-none mb-1">{{ item.value }}</span>
            <span class="text-[12px] text-zinc-400 dark:text-zinc-500">{{ item.sub }}</span>
          </div>
          
          <div v-else class="flex flex-col items-center">
            <component :is="item.icon" class="w-7 h-7 text-zinc-500 dark:text-zinc-400 mb-1" stroke-width="2" />
            <span class="text-[12px] text-zinc-400 dark:text-zinc-500">{{ item.subLabel }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
