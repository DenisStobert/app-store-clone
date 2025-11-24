<script setup>
import { ref, inject } from 'vue'
import { 
  UserX, 
  BarChart2, 
  Settings, 
  ChevronRight, 
  ChevronLeft
} from 'lucide-vue-next'

const showPrivacyDetails = ref(false)
const criticalData = inject('criticalData')
</script>

<template>
  <div class="py-4 border-b border-zinc-200 dark:border-zinc-800/50 mx-5">
    <!-- Header -->
    <button 
      class="flex items-center justify-between w-full mb-4 group"
      @click="showPrivacyDetails = true"
    >
      <h2 class="text-[22px] font-bold text-black dark:text-white group-active:opacity-50 transition-opacity">App Privacy</h2>
      <ChevronRight class="w-6 h-6 text-zinc-400 group-active:opacity-50 transition-opacity" />
    </button>
    
    <p class="text-[13px] text-zinc-700 dark:text-zinc-300 mb-6 leading-relaxed">
      The developer, <span class="font-semibold text-black dark:text-white">{{ criticalData.header.publisher }}</span>, indicated that the app's privacy practices may include handling of data as described below. For more information, see the <a href="#" class="text-[#0a84ff]">developer's privacy policy</a>.
    </p>

    <div class="space-y-4">
      <!-- Data Not Linked to You Card -->
      <div 
        class="bg-zinc-100 dark:bg-[#1c1c1e] rounded-[20px] p-5 cursor-pointer active:scale-98 transition-transform border border-zinc-200 dark:border-zinc-800"
        @click="showPrivacyDetails = true"
      >
        <div class="flex flex-col items-center text-center mb-6">
          <UserX class="w-10 h-10 text-[#0a84ff] mb-3" />
          <h3 class="font-bold text-[17px] text-black dark:text-white mb-1">Data Not Linked to You</h3>
          <p class="text-[13px] text-zinc-500 dark:text-zinc-400 leading-tight max-w-[90%]">
            The following data may be collected but it is not linked to your identity:
          </p>
        </div>
        
        <div class="grid grid-cols-2 gap-y-4 gap-x-2">
           <div class="flex items-center gap-2">
             <BarChart2 class="w-4 h-4 text-zinc-400" />
             <span class="text-[13px] font-medium text-black dark:text-white">Usage Data</span>
           </div>
           <div class="flex items-center gap-2">
             <Settings class="w-4 h-4 text-zinc-400" />
             <span class="text-[13px] font-medium text-black dark:text-white">Diagnostics</span>
           </div>
        </div>
      </div>
    </div>
    
    <p class="text-[12px] text-zinc-500 dark:text-zinc-400 mt-6 leading-relaxed">
      Privacy practices may vary based, for example, on the features you use or your age. <a href="#" class="text-[#0a84ff]">Learn More</a>
    </p>

    <!-- Privacy Details Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="translate-x-full"
        enter-to-class="translate-x-0"
        leave-active-class="transition duration-300 ease-in"
        leave-from-class="translate-x-0"
        leave-to-class="translate-x-full"
      >
        <div 
          v-if="showPrivacyDetails" 
          class="fixed inset-0 z-[100] bg-white dark:bg-black overflow-y-auto"
        >
          <!-- Header -->
          <div class="sticky top-0 z-10 bg-white/80 dark:bg-[#1c1c1e]/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-4 h-[52px]">
             <button 
               @click="showPrivacyDetails = false"
               class="flex items-center text-[#0a84ff] text-[17px] -ml-2"
             >
               <ChevronLeft class="w-6 h-6" />
               Back
             </button>
             <!-- Empty div to balance the header if needed, or title -->
             <div class="w-16"></div> 
          </div>

          <div class="p-5 max-w-2xl mx-auto pt-2">
             <h1 class="text-[34px] font-bold text-black dark:text-white mb-6 leading-tight">App Privacy</h1>
             
             <p class="text-[15px] text-zinc-900 dark:text-zinc-100 mb-6 leading-relaxed">
               The developer, <span class="font-semibold">{{ criticalData.header.publisher }}</span>, indicated that the app's privacy practices may include handling of data as described below. This information has not been verified by Apple. For more information, see the <a href="#" class="text-[#0a84ff]">developer's privacy policy</a>.
             </p>
             
             <div class="mb-8 pb-8 border-b border-zinc-200 dark:border-zinc-800">
                <p class="text-[15px] text-zinc-900 dark:text-zinc-100 mb-4 leading-relaxed">
                  To help you better understand the developer's responses, see <a href="#" class="text-[#0a84ff]">Privacy Definitions and Examples</a>.
                </p>
                <p class="text-[15px] text-zinc-900 dark:text-zinc-100 leading-relaxed">
                  Privacy practices may vary based, for example, on the features you use or your age. <a href="#" class="text-[#0a84ff]">Learn More</a>
                </p>
             </div>

             <div class="space-y-8">
                <div>
                   <div class="flex items-center gap-3 mb-4">
                      <UserX class="w-7 h-7 text-[#0a84ff]" />
                      <h3 class="font-bold text-[20px] text-black dark:text-white">Data Not Linked to You</h3>
                   </div>
                   <p class="text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
                     The following data, which may be collected but is not linked to your identity, may be used for the following purposes:
                   </p>
                   
                   <div class="ml-10">
                      <h4 class="font-bold text-[15px] text-black dark:text-white mb-3">Analytics</h4>
                      <div class="space-y-4">
                         <div class="flex items-start gap-4">
                            <BarChart2 class="w-5 h-5 text-zinc-400 mt-0.5" />
                            <div>
                               <div class="text-[15px] font-medium text-black dark:text-white">Usage Data</div>
                               <div class="text-[13px] text-zinc-500 dark:text-zinc-400">Product Interaction</div>
                            </div>
                         </div>
                         <div class="flex items-start gap-4">
                            <Settings class="w-5 h-5 text-zinc-400 mt-0.5" />
                            <div>
                               <div class="text-[15px] font-medium text-black dark:text-white">Diagnostics</div>
                               <div class="text-[13px] text-zinc-500 dark:text-zinc-400">Crash Data</div>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
