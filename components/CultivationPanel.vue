<template>
  <div class="bg-black/20 p-4 rounded-lg mt-4">
    <h3 class="text-lg font-semibold text-yellow-300 mb-3">🧘 Tu Luyện</h3>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- Cultivation Methods -->
      <div class="space-y-3">
        <h4 class="text-md font-semibold text-blue-300">Phương Pháp Tu Luyện</h4>
        
        <div class="space-y-2">
          <button 
            v-for="method in cultivationMethods" 
            :key="method.id"
            @click="startCultivation(method)"
            :disabled="method.requiredLevel > player.level"
            :class="[
              'w-full p-3 rounded-lg text-left transition-all duration-200',
              method.requiredLevel > player.level 
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600/20 to-blue-600/20 hover:from-purple-600/30 hover:to-blue-600/30 text-white border border-purple-500/30'
            ]"
          >
            <div class="flex justify-between items-center">
              <div>
                <div class="font-semibold">{{ method.name }}</div>
                <div class="text-sm text-gray-300">{{ method.description }}</div>
              </div>
              <div class="text-right">
                <div class="text-yellow-300">+{{ method.expRate }} EXP/s</div>
                <div class="text-xs text-gray-400">Cấp {{ method.requiredLevel }}+</div>
              </div>
            </div>
          </button>
        </div>
      </div>

      <!-- Current Cultivation Status -->
      <div class="space-y-3">
        <h4 class="text-md font-semibold text-green-300">Trạng Thái Tu Luyện</h4>
        
        <div class="bg-gray-800/50 p-4 rounded-lg">
          <div v-if="currentCultivation" class="space-y-2">
            <div class="flex justify-between">
              <span class="text-gray-300">Đang tu luyện:</span>
              <span class="text-yellow-300">{{ currentCultivation.name }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-300">Tốc độ:</span>
              <span class="text-green-300">+{{ currentCultivation.expRate }} EXP/s</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-300">Thời gian:</span>
              <span class="text-blue-300">{{ formatTime(cultivationTime) }}</span>
            </div>
          </div>
          <div v-else class="text-center text-gray-500 py-4">
            <div class="text-2xl mb-2">🧘‍♂️</div>
            <div>Chưa bắt đầu tu luyện</div>
            <div class="text-sm mt-1">Chọn phương pháp tu luyện để bắt đầu</div>
          </div>
        </div>

        <!-- Cultivation Bonuses -->
        <div class="bg-gray-800/50 p-4 rounded-lg">
          <h5 class="text-sm font-semibold text-purple-300 mb-2">Bonus Tu Luyện</h5>
          <div class="space-y-1 text-sm">
            <div class="flex justify-between">
              <span class="text-gray-300">Bonus căn cốt:</span>
              <span class="text-green-300">+{{ (player.stats?.cultivationBonus || 0) * 100 }}%</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-300">Bonus linh thạch:</span>
              <span class="text-blue-300">+{{ (player.stats?.spiritStoneBonus || 0) * 100 }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const player = useState('player')

const currentCultivation = ref(null)
const cultivationTime = ref(0)
const cultivationStartTime = ref(null)

const cultivationMethods = [
  {
    id: 'basic',
    name: 'Tu Luyện Cơ Bản',
    description: 'Phương pháp tu luyện cơ bản nhất',
    expRate: 10,
    requiredLevel: 1
  },
  {
    id: 'meditation',
    name: 'Thiền Định',
    description: 'Tập trung tinh thần để tu luyện',
    expRate: 15,
    requiredLevel: 3
  },
  {
    id: 'spirit_absorption',
    name: 'Hấp Thụ Linh Khí',
    description: 'Hấp thụ linh khí từ thiên địa',
    expRate: 25,
    requiredLevel: 5
  },
  {
    id: 'pill_refinement',
    name: 'Luyện Đan',
    description: 'Luyện chế đan dược để tăng tu vi',
    expRate: 40,
    requiredLevel: 8
  }
]

const startCultivation = (method) => {
  if (method.requiredLevel > player.value.level) return
  
  currentCultivation.value = method
  cultivationStartTime.value = Date.now()
  cultivationTime.value = 0
  
  // Start cultivation timer
  const interval = setInterval(() => {
    if (!currentCultivation.value) {
      clearInterval(interval)
      return
    }
    
    cultivationTime.value = Math.floor((Date.now() - cultivationStartTime.value) / 1000)
    
    // Add experience based on cultivation method
    const bonus = 1 + (player.value.stats?.cultivationBonus || 0)
    const expGain = Math.floor(method.expRate * bonus)
    player.value.exp += expGain
  }, 1000)
}

const formatTime = (seconds) => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  
  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`
  } else if (minutes > 0) {
    return `${minutes}m ${secs}s`
  } else {
    return `${secs}s`
  }
}
</script>
