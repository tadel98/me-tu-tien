<template>
  <div class="level-panel bg-black/20 p-4 rounded-lg">
    <h3 class="text-lg font-semibold text-yellow-300 mb-3">📊 Thông Tin Đạo Lộ</h3>
    
    <div class="space-y-4">
      <!-- Character Level & Realm -->
      <div class="bg-gray-800/50 p-4 rounded-lg">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-3">
            <div class="text-3xl">🧙‍♂️</div>
            <div>
              <h4 class="text-xl font-bold text-white">{{ player?.name || 'Đạo Hữu Vô Danh' }}</h4>
              <p class="text-sm text-gray-300">{{ player?.realm || 'Luyện Khí Nhất Trọng' }}</p>
            </div>
          </div>
          <div class="text-right">
            <div class="text-2xl font-bold text-blue-300">Cấp {{ player?.level || 1 }}</div>
            <div class="text-sm text-gray-400">Đạo Lộ</div>
          </div>
        </div>
        
        <!-- Experience Bar -->
        <div class="space-y-2">
          <div class="flex justify-between text-sm">
            <span class="text-gray-300">Kinh nghiệm tu luyện</span>
            <span class="text-blue-300">{{ player?.exp || 0 }}/{{ player?.expToNextLevel || 100 }}</span>
          </div>
          <div class="w-full bg-gray-700 rounded-full h-3">
            <div 
              class="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
              :style="{ width: expPercentage + '%' }"
            ></div>
          </div>
          <div class="text-center text-xs text-gray-400">
            {{ expPercentage.toFixed(1) }}% hoàn thành
          </div>
        </div>
      </div>

      <!-- Cultivation Progress -->
      <div class="bg-gray-800/50 p-4 rounded-lg">
        <h5 class="text-md font-semibold text-green-300 mb-3">Tiến Trình Tu Luyện</h5>
        
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div class="space-y-2">
            <div class="flex justify-between">
              <span class="text-gray-300">Cấp độ hiện tại:</span>
              <span class="text-white font-semibold">{{ player?.level || 1 }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-300">Cảnh giới:</span>
              <span class="text-blue-300">{{ player?.realm || 'Luyện Khí Nhất Trọng' }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-300">Kinh nghiệm:</span>
              <span class="text-green-300">{{ player?.exp || 0 }}</span>
            </div>
          </div>
          
          <div class="space-y-2">
            <div class="flex justify-between">
              <span class="text-gray-300">Cần để lên cấp:</span>
              <span class="text-yellow-300">{{ (player?.expToNextLevel || 100) - (player?.exp || 0) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-300">Tốc độ tu luyện:</span>
              <span class="text-purple-300">+{{ cultivationRate }}/s</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-300">Thời gian ước tính:</span>
              <span class="text-orange-300">{{ estimatedTime }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Realm Progression -->
      <div class="bg-gray-800/50 p-4 rounded-lg">
        <h5 class="text-md font-semibold text-purple-300 mb-3">Cảnh Giới Chuyển Sinh</h5>
        <div class="mb-4 p-3 bg-purple-900/30 rounded-lg border border-purple-500/30">
          <div class="text-lg font-bold text-purple-200 mb-2">
            {{ REINCARNATION_REALMS[player?.reincarnationRealm || 0]?.title || 'Phàm cảnh' }}
          </div>
          <div class="text-sm text-purple-300 leading-relaxed">
            {{ REINCARNATION_REALMS[player?.reincarnationRealm || 0]?.description || 'Thân thể và linh hồn còn vướng bụi trần...' }}
          </div>
        </div>
        
        <h5 class="text-md font-semibold text-purple-300 mb-3">Cảnh Giới Tu Tiên Hiện Tại</h5>
        
        <!-- Hiển thị cảnh giới hiện tại -->
        <div class="p-4 rounded-lg border bg-gradient-to-r from-purple-600/50 to-blue-600/50 border-purple-400 shadow-lg shadow-purple-500/25">
          <div class="flex justify-between items-center mb-3">
            <div>
              <div class="font-bold text-white text-lg">{{ player?.realm || 'Luyện Khí Nhất Trọng' }}</div>
              <div class="text-sm text-gray-300">Cấp độ {{ player?.level || 1 }}</div>
            </div>
            <div class="text-right">
              <div class="text-yellow-400 font-bold text-lg">🔥 Hiện Tại</div>
            </div>
          </div>
          
          <!-- Thanh tiến trình EXP -->
          <div class="mb-2">
            <div class="flex justify-between text-sm text-gray-300 mb-1">
              <span>EXP: {{ (player?.exp || 0).toLocaleString() }}</span>
              <span>{{ (player?.expToNextLevel || 100).toLocaleString() }} EXP</span>
            </div>
            <div class="w-full bg-gray-700 rounded-full h-2">
              <div 
                class="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                :style="{ width: expPercentage + '%' }"
              ></div>
            </div>
          </div>
          
          <!-- Thông tin cảnh giới tiếp theo -->
          <div v-if="nextRealm" class="mt-3 p-2 bg-gray-800/50 rounded border border-gray-600/50">
            <div class="text-sm text-gray-400 mb-1">Cảnh giới tiếp theo:</div>
            <div class="text-sm text-blue-300">{{ nextRealm.name }}</div>
            <div class="text-xs text-gray-500">{{ nextRealm.exp.toLocaleString() }} EXP</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { REALM_LEVELS, REINCARNATION_REALMS } from '~/gamedata/realms.js'

const player = useState('player')

const expPercentage = computed(() => {
  if (!player.value || !player.value.expToNextLevel) return 0
  return (player.value.exp / player.value.expToNextLevel) * 100
})

const cultivationRate = computed(() => {
  if (!player.value || !player.value.stats) return 10
  const baseRate = 10
  return Math.floor(baseRate * (1 + (player.value.stats.cultivationBonus || 0)))
})

const estimatedTime = computed(() => {
  if (!player.value || !player.value.expToNextLevel) return 'N/A'
  
  const expNeeded = player.value.expToNextLevel - player.value.exp
  const timeInSeconds = expNeeded / cultivationRate.value
  
  if (timeInSeconds < 60) {
    return `${Math.ceil(timeInSeconds)}s`
  } else if (timeInSeconds < 3600) {
    return `${Math.ceil(timeInSeconds / 60)}m`
  } else {
    return `${Math.ceil(timeInSeconds / 3600)}h`
  }
})

const getCurrentRealmIndex = () => {
  if (!player.value || !player.value.level) return 0
  return Math.min(player.value.level - 1, REALM_LEVELS.length - 1)
}

const nextRealm = computed(() => {
  const currentIndex = getCurrentRealmIndex()
  if (currentIndex >= 0 && currentIndex < REALM_LEVELS.length - 1) {
    return REALM_LEVELS[currentIndex + 1]
  }
  return null
})
</script>

<style scoped>
.level-panel {
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Animation for progress bars */
.bg-gradient-to-r {
  background-size: 200% 100%;
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
</style>
