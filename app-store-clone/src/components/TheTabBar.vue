<script setup>
const tabs = [
  { name: 'Today', icon: 'today' },
  { name: 'Games', icon: 'games' },
  { name: 'Apps', icon: 'apps' },
  { name: 'Arcade', icon: 'arcade' },
  { name: 'Search', icon: 'search', active: true },
]
</script>

<template>
  <div class="fixed bottom-0 left-0 right-0 bg-[#1c1c1e]/90 backdrop-blur-xl border-t border-zinc-800 pb-5 pt-1 z-50">
    <div class="flex justify-between px-2 max-w-3xl mx-auto">
      <div 
        v-for="tab in tabs" 
        :key="tab.name"
        class="flex-1 flex flex-col items-center gap-1 cursor-pointer"
        :class="tab.active ? 'text-blue-500' : 'text-zinc-500'"
      >
        <!-- Icons (Simplified SVGs) -->
        <svg v-if="tab.icon === 'today'" class="w-7 h-7" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/><rect x="7" y="7" width="10" height="2"/><rect x="7" y="11" width="10" height="2"/><rect x="7" y="15" width="6" height="2"/></svg>
        <svg v-if="tab.icon === 'games'" class="w-7 h-7" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 5.9l.8-.8C19.6 3.7 17.8 3 16 3s-3.6.7-5 2.1l.8.8C13 4.8 14.5 4.2 16 4.2c1.5 0 3 .6 4.2 1.7zM4 16c0 1.5.6 3 1.7 4.2l.8-.8C5.4 18.3 4.8 17.2 4.8 16c0-1.2.6-2.3 1.7-3.4l-.8-.8C4.6 13 4 14.5 4 16zm14.2 4.2c1.2-1.2 1.8-2.7 1.8-4.2s-.6-3-1.8-4.2l-.8.8c1.1 1.1 1.7 2.2 1.7 3.4 0 1.2-.6 2.3-1.7 3.4l.8.8zM8 16c0-1.2.6-2.3 1.7-3.4l-.8-.8C7.8 13 7.2 14.5 7.2 16c0 1.5.6 3 1.7 4.2l.8-.8C8.6 18.3 8 17.2 8 16zm-4.2-5.9l.8.8C5.7 9.8 7.2 9.2 8.8 9.2c1.5 0 3 .6 4.2 1.7l.8-.8C12.4 8.7 10.6 8 8.8 8c-1.8 0-3.6.7-5 2.1z"/></svg>
        <svg v-if="tab.icon === 'apps'" class="w-7 h-7" viewBox="0 0 24 24" fill="currentColor"><path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/></svg>
        <svg v-if="tab.icon === 'arcade'" class="w-7 h-7" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.2L12 8.5l-2.5 1.2L12 11zm0 2l-5-2.5-5 2.5L12 22l10-9-5-2.5-5 2.5z"/></svg>
        <svg v-if="tab.icon === 'search'" class="w-7 h-7" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        
        <span class="text-[10px] font-medium">{{ tab.name }}</span>
      </div>
    </div>
  </div>
</template>
