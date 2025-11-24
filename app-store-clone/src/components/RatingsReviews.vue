<script setup>
import { ref, inject, computed } from 'vue'
import { Star } from 'lucide-vue-next'
import IOSSheet from './IOSSheet.vue'

const showAllReviews = ref(false)

const criticalData = inject('criticalData')
const secondaryData = inject('secondaryData')

// Computed ratings object that merges critical summary with secondary breakdown
const ratings = computed(() => {
  if (!secondaryData.value) {
    return {
      ...criticalData.ratings,
      breakdown: [0, 0, 0, 0, 0] // Placeholder until loaded
    }
  }
  return {
    ...criticalData.ratings,
    breakdown: secondaryData.value.ratingsBreakdown
  }
})

const reviews = computed(() => secondaryData.value?.reviews || [])
</script>

<template>
  <div class="py-4 border-b border-zinc-200 dark:border-zinc-800/50 mx-5">
    <div class="flex items-center justify-between mb-3">
      <h2 class="text-[22px] font-bold text-black dark:text-white">Ratings & Reviews</h2>
      <button class="text-[#0a84ff] text-[17px] active:opacity-50" @click="showAllReviews = true">See All</button>
    </div>

    <div class="flex gap-6 mb-6">
      <!-- Rating Number -->
      <div class="flex flex-col justify-center items-center">
        <span class="text-[60px] font-bold text-black dark:text-white leading-none tracking-tighter">{{ ratings.score }}</span>
        <span class="text-[15px] font-bold text-zinc-500 dark:text-zinc-400 mt-1">out of 5</span>
      </div>

      <!-- Histogram -->
      <div class="flex-1 flex flex-col justify-center gap-[2px]">
        <div v-for="(percent, index) in ratings.breakdown" :key="index" class="flex items-center gap-2 h-[8px]">
          <div class="flex justify-end w-8">
             <div class="flex gap-[1px]">
               <Star 
                 v-for="n in (5 - index)" 
                 :key="n" 
                 class="w-[8px] h-[8px] fill-zinc-400 text-zinc-400" 
                 stroke-width="0"
               />
             </div>
          </div>
          <div class="flex-1 h-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden relative">
            <div class="absolute top-0 left-0 bottom-0 bg-zinc-500 dark:bg-zinc-400 rounded-full" :style="{ width: (percent * 100) + '%' }"></div>
          </div>
        </div>
        <div class="text-right text-[13px] text-zinc-400 dark:text-zinc-500 mt-1 font-medium">{{ ratings.count }}</div>
      </div>
    </div>

    <!-- Reviews Scroll -->
    <div class="overflow-x-auto no-scrollbar flex gap-4 snap-x -mx-5 px-5 pb-2">
      <div 
        v-for="review in reviews" 
        :key="review.id"
        class="flex-none w-[340px] bg-zinc-100 dark:bg-[#1c1c1e] p-5 rounded-[22px] snap-center"
      >
        <div class="flex justify-between items-center mb-3">
          <div class="flex text-black dark:text-white">
            <Star v-for="n in 5" :key="n" class="w-3.5 h-3.5" :class="n <= review.rating ? 'fill-current' : 'text-zinc-300 dark:text-zinc-700'" />
          </div>
          <span class="text-zinc-400 text-[13px]">{{ review.date }} &middot; {{ review.user }}</span>
        </div>
        <h3 class="font-bold text-black dark:text-white truncate mb-1">{{ review.title }}</h3>
        <p class="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300 line-clamp-4 mb-3">
          {{ review.text }}
        </p>
        
        <!-- Developer Response -->
        <div v-if="review.response" class="mt-3 pt-3">
           <div class="flex justify-between items-baseline mb-1">
              <span class="font-bold text-[15px] text-black dark:text-white">Developer Response</span>
              <span class="text-[13px] text-zinc-400">{{ review.response.date }}</span>
           </div>
           <p class="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300 line-clamp-3">
             {{ review.response.text }}
           </p>
        </div>
      </div>
    </div>

    <IOSSheet :isOpen="showAllReviews" title="Ratings & Reviews" @close="showAllReviews = false">
      <div class="divide-y divide-zinc-100 dark:divide-zinc-800">
        <div v-for="review in reviews" :key="review.id" class="py-4 first:pt-0">
           <div class="flex justify-between items-start mb-2">
              <h3 class="font-bold text-black dark:text-white">{{ review.title }}</h3>
              <span class="text-zinc-400 text-sm">{{ review.date }}</span>
           </div>
           <div class="flex items-center gap-2 mb-2">
              <div class="flex text-[#ff9500]">
                <Star v-for="n in 5" :key="n" class="w-3 h-3" :class="n <= review.rating ? 'fill-current' : 'text-zinc-300 dark:text-zinc-700'" />
              </div>
              <span class="text-zinc-400 text-sm">{{ review.user }}</span>
           </div>
           <p class="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed">
             {{ review.text }}
           </p>
        </div>
      </div>
    </IOSSheet>
  </div>
</template>
