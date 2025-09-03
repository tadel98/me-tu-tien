<template>
  <div class="bg-black/20 p-4 rounded-lg mt-4">
    <h3 class="text-lg font-semibold text-yellow-300 mb-3">🗺️ Bản Đồ Tu Tiên</h3>
    
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <!-- Map Areas -->
      <div class="lg:col-span-2">
        <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div 
            v-for="area in mapAreas" 
            :key="area.id"
            @click="selectArea(area)"
            :class="[
              'p-4 rounded-lg border-2 cursor-pointer transition-all duration-200',
              selectedArea?.id === area.id
                ? 'border-yellow-400 bg-yellow-400/10'
                : 'border-gray-600 bg-gray-800/30 hover:border-gray-400 hover:bg-gray-700/30'
            ]"
          >
            <div class="text-center">
              <div class="text-3xl mb-2">{{ area.icon }}</div>
              <h4 class="font-semibold text-white mb-1">{{ area.name }}</h4>
              <p class="text-xs text-gray-300 mb-2">{{ area.description }}</p>
              <div class="space-y-1">
                <div class="text-xs text-blue-300">Cấp: {{ area.minLevel }}-{{ area.maxLevel }}</div>
                <div class="text-xs text-green-300">EXP: {{ area.expReward }}/h</div>
                <div class="text-xs text-purple-300">Linh thạch: {{ area.spiritStoneReward }}/h</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Area Details -->
      <div class="space-y-4">
        <div v-if="selectedArea" class="bg-gray-800/50 p-4 rounded-lg">
          <h4 class="text-lg font-semibold text-yellow-300 mb-3">{{ selectedArea.name }}</h4>
          
          <div class="space-y-3">
            <div>
              <h5 class="text-sm font-semibold text-blue-300 mb-2">Mô tả</h5>
              <p class="text-sm text-gray-300">{{ selectedArea.fullDescription }}</p>
            </div>
            
            <div>
              <h5 class="text-sm font-semibold text-green-300 mb-2">Phần thưởng</h5>
              <div class="space-y-1 text-sm">
                <div class="flex justify-between">
                  <span class="text-gray-300">Kinh nghiệm:</span>
                  <span class="text-green-300">+{{ selectedArea.expReward }}/h</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-300">Linh thạch:</span>
                  <span class="text-blue-300">+{{ selectedArea.spiritStoneReward }}/h</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-300">Vật phẩm:</span>
                  <span class="text-purple-300">{{ selectedArea.dropChance }}%</span>
                </div>
              </div>
            </div>

            <div>
              <h5 class="text-sm font-semibold text-red-300 mb-2">Yêu cầu</h5>
              <div class="space-y-1 text-sm">
                <div class="flex justify-between">
                  <span class="text-gray-300">Cấp độ tối thiểu:</span>
                  <span :class="player.level >= selectedArea.minLevel ? 'text-green-300' : 'text-red-300'">
                    {{ selectedArea.minLevel }}
                  </span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-300">Cấp độ tối đa:</span>
                  <span class="text-blue-300">{{ selectedArea.maxLevel }}</span>
                </div>
              </div>
            </div>

            <button 
              @click="enterArea(selectedArea)"
              :disabled="player.level < selectedArea.minLevel || player.level > selectedArea.maxLevel"
              :class="[
                'w-full py-2 px-4 rounded-lg font-semibold transition-all duration-200',
                player.level >= selectedArea.minLevel && player.level <= selectedArea.maxLevel
                  ? 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 text-white'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              ]"
            >
              {{ player.level < selectedArea.minLevel ? 'Cấp độ quá thấp' : 
                 player.level > selectedArea.maxLevel ? 'Cấp độ quá cao' : 'Vào khu vực' }}
            </button>
          </div>
        </div>

        <div v-else class="bg-gray-800/50 p-4 rounded-lg text-center">
          <div class="text-4xl mb-3">🗺️</div>
          <p class="text-gray-400">Chọn một khu vực để xem chi tiết</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const player = useState('player')
const selectedArea = ref(null)

const mapAreas = [
  {
    id: 'beginner_forest',
    name: 'Rừng Sơ Cấp',
    description: 'Nơi bắt đầu tu tiên',
    fullDescription: 'Một khu rừng yên tĩnh, thích hợp cho những tu sĩ mới bắt đầu con đường tu tiên. Linh khí ở đây tương đối ổn định và dễ hấp thụ.',
    icon: '🌲',
    minLevel: 1,
    maxLevel: 5,
    expReward: 50,
    spiritStoneReward: 10,
    dropChance: 15
  },
  {
    id: 'spirit_mountain',
    name: 'Núi Linh Khí',
    description: 'Núi linh khí dồi dào',
    fullDescription: 'Ngọn núi cao chót vót, nơi linh khí thiên địa tụ tập. Đây là nơi lý tưởng để tu luyện và tăng cường tu vi.',
    icon: '⛰️',
    minLevel: 3,
    maxLevel: 8,
    expReward: 80,
    spiritStoneReward: 20,
    dropChance: 25
  },
  {
    id: 'demon_valley',
    name: 'Thung Lũng Yêu Ma',
    description: 'Nơi nguy hiểm nhưng giàu có',
    fullDescription: 'Thung lũng đầy yêu ma và quái vật. Mặc dù nguy hiểm nhưng phần thưởng rất phong phú cho những ai dám mạo hiểm.',
    icon: '👹',
    minLevel: 6,
    maxLevel: 12,
    expReward: 120,
    spiritStoneReward: 35,
    dropChance: 40
  },
  {
    id: 'celestial_peak',
    name: 'Đỉnh Tiên Cảnh',
    description: 'Đỉnh cao của tu tiên',
    fullDescription: 'Đỉnh núi cao nhất, nơi linh khí tinh khiết nhất. Chỉ những tu sĩ đã đạt đến cảnh giới cao mới có thể tu luyện ở đây.',
    icon: '☁️',
    minLevel: 10,
    maxLevel: 15,
    expReward: 200,
    spiritStoneReward: 60,
    dropChance: 60
  },
  {
    id: 'ancient_ruins',
    name: 'Tàn Tích Cổ Xưa',
    description: 'Di tích của tiên nhân',
    fullDescription: 'Những tàn tích cổ xưa chứa đựng bí mật của các tiên nhân thời xưa. Nơi đây ẩn chứa nhiều bảo vật và công pháp quý giá.',
    icon: '🏛️',
    minLevel: 8,
    maxLevel: 20,
    expReward: 150,
    spiritStoneReward: 45,
    dropChance: 50
  },
  {
    id: 'spirit_lake',
    name: 'Hồ Linh Khí',
    description: 'Hồ nước linh khí tinh khiết',
    fullDescription: 'Một hồ nước trong suốt, nơi linh khí tụ tập dưới dạng lỏng. Tu luyện ở đây có thể tăng cường đáng kể tu vi.',
    icon: '🏞️',
    minLevel: 5,
    maxLevel: 10,
    expReward: 100,
    spiritStoneReward: 25,
    dropChance: 30
  }
]

const selectArea = (area) => {
  selectedArea.value = area
}

const enterArea = (area) => {
  if (player.value.level < area.minLevel || player.value.level > area.maxLevel) return
  
  // Start auto-farming in the area
  console.log(`Đã vào khu vực: ${area.name}`)
  // Here you would implement the auto-farming logic
}
</script>
