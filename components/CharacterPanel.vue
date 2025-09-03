<script setup>
import { ref } from 'vue'
import LevelPanel from './LevelPanel.vue'
import SkillPanel from './SkillPanel.vue'
import AvatarUploadPopup from './AvatarUploadPopup.vue'

const player = useState('player')
const showAvatarPopup = ref(false)

const openAvatarPopup = () => {
  showAvatarPopup.value = true
}

const closeAvatarPopup = () => {
  showAvatarPopup.value = false
}

const handleAvatarSave = (avatar) => {
  console.log('Avatar saved:', avatar)
  closeAvatarPopup()
}
</script>

<template>
  <div class="character-panel space-y-4">
    <!-- Character Header -->
    <div class="bg-black/20 p-4 rounded-lg">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold text-yellow-300">👤 Thông Tin Nhân Vật</h3>
        <button 
          @click="openAvatarPopup"
          class="px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-lg text-sm font-semibold transition-all duration-200"
        >
          🖼️ Đổi Avatar
        </button>
      </div>
      
      <div class="flex items-center gap-4">
        <div class="relative">
          <img 
            :src="player?.avatar || 'https://i.pinimg.com/736x/a7/6a/5a/a76a5a3a3a830f3687af369796e6a143.jpg'" 
            :alt="player?.name || 'Avatar'"
            class="w-16 h-16 rounded-full border-2 border-yellow-400"
          />
          <div class="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
            <span class="text-white text-xs">✓</span>
          </div>
        </div>
        
        <div class="flex-1">
          <h4 class="text-xl font-bold text-white">{{ player?.name || 'Đạo Hữu Vô Danh' }}</h4>
          <p class="text-sm text-gray-300">{{ player?.realm || 'Luyện Khí Nhất Trọng' }}</p>
          <div class="flex items-center gap-4 mt-2 text-sm">
            <span class="text-blue-300">Cấp {{ player?.level || 1 }}</span>
            <span class="text-green-300">{{ player?.exp || 0 }}/{{ player?.expToNextLevel || 100 }} EXP</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Level Panel -->
    <LevelPanel />

    <!-- Skill Panel -->
    <SkillPanel />

    <!-- Avatar Upload Popup -->
    <AvatarUploadPopup 
      :is-open="showAvatarPopup"
      @close="closeAvatarPopup"
      @save="handleAvatarSave"
    />
  </div>
</template>

<style scoped>
.character-panel {
  backdrop-filter: blur(10px);
}

/* Hover effects */
button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}
</style>