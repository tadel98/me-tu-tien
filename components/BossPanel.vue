<template>
  <div class="bg-black/20 p-4 rounded-lg mt-4">
    <h3 class="text-lg font-semibold text-yellow-300 mb-3">👹 Boss Tu Tiên</h3>
    
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Boss List -->
      <div class="space-y-4">
        <h4 class="text-md font-semibold text-red-300 mb-3">Danh Sách Boss</h4>
        
        <div class="space-y-3">
          <div 
            v-for="boss in bossList" 
            :key="boss.id"
            @click="selectBoss(boss)"
            :class="[
              'p-4 rounded-lg border-2 cursor-pointer transition-all duration-200',
              selectedBoss?.id === boss.id
                ? 'border-red-400 bg-red-400/10'
                : 'border-gray-600 bg-gray-800/30 hover:border-gray-400 hover:bg-gray-700/30'
            ]"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="text-3xl">{{ boss.icon }}</div>
                <div>
                  <h5 class="font-semibold text-white">{{ boss.name }}</h5>
                  <p class="text-sm text-gray-300">{{ boss.title }}</p>
                </div>
              </div>
              <div class="text-right">
                <div class="text-sm text-red-300">Cấp {{ boss.level }}</div>
                <div class="text-xs text-gray-400">{{ boss.realm }}</div>
              </div>
            </div>
            
            <!-- Boss HP Bar -->
            <div class="mt-3">
              <div class="flex justify-between text-xs text-gray-400 mb-1">
                <span>HP</span>
                <span>{{ boss.currentHp }}/{{ boss.maxHp }}</span>
              </div>
              <div class="w-full bg-gray-700 rounded-full h-2">
                <div 
                  class="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full transition-all duration-300"
                  :style="{ width: (boss.currentHp / boss.maxHp) * 100 + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Boss Details & Battle -->
      <div class="space-y-4">
        <div v-if="selectedBoss" class="bg-gray-800/50 p-4 rounded-lg">
          <h4 class="text-lg font-semibold text-red-300 mb-3">{{ selectedBoss.name }}</h4>
          
          <div class="space-y-4">
            <!-- Boss Info -->
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span class="text-gray-300">Cấp độ:</span>
                <span class="text-white ml-2">{{ selectedBoss.level }}</span>
              </div>
              <div>
                <span class="text-gray-300">Cảnh giới:</span>
                <span class="text-blue-300 ml-2">{{ selectedBoss.realm }}</span>
              </div>
              <div>
                <span class="text-gray-300">HP:</span>
                <span class="text-red-300 ml-2">{{ selectedBoss.currentHp }}/{{ selectedBoss.maxHp }}</span>
              </div>
              <div>
                <span class="text-gray-300">Tấn công:</span>
                <span class="text-orange-300 ml-2">{{ selectedBoss.attack }}</span>
              </div>
            </div>

            <!-- Boss Description -->
            <div>
              <h5 class="text-sm font-semibold text-yellow-300 mb-2">Mô tả</h5>
              <p class="text-sm text-gray-300">{{ selectedBoss.description }}</p>
            </div>

            <!-- Rewards -->
            <div>
              <h5 class="text-sm font-semibold text-green-300 mb-2">Phần thưởng</h5>
              <div class="space-y-1 text-sm">
                <div class="flex justify-between">
                  <span class="text-gray-300">Kinh nghiệm:</span>
                  <span class="text-green-300">+{{ selectedBoss.expReward }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-300">Linh thạch:</span>
                  <span class="text-blue-300">+{{ selectedBoss.spiritStoneReward }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-300">Vật phẩm:</span>
                  <span class="text-purple-300">{{ selectedBoss.dropChance }}%</span>
                </div>
              </div>
            </div>

            <!-- Battle Status -->
            <div v-if="isBattling" class="bg-red-900/20 p-3 rounded-lg border border-red-500/30">
              <div class="flex items-center justify-between mb-2">
                <span class="text-red-300 font-semibold">Đang chiến đấu...</span>
                <span class="text-yellow-300">{{ battleTime }}s</span>
              </div>
              <div class="w-full bg-gray-700 rounded-full h-2">
                <div 
                  class="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full transition-all duration-1000"
                  :style="{ width: battleProgress + '%' }"
                ></div>
              </div>
            </div>

            <!-- Battle Button -->
            <button 
              @click="startBattle(selectedBoss)"
              :disabled="player.level < selectedBoss.minLevel || isBattling"
              :class="[
                'w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200',
                player.level >= selectedBoss.minLevel && !isBattling
                  ? 'bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              ]"
            >
              {{ player.level < selectedBoss.minLevel ? 'Cấp độ quá thấp' : 
                 isBattling ? 'Đang chiến đấu...' : 'Chiến đấu với Boss' }}
            </button>
          </div>
        </div>

        <div v-else class="bg-gray-800/50 p-4 rounded-lg text-center">
          <div class="text-4xl mb-3">👹</div>
          <p class="text-gray-400">Chọn một Boss để xem chi tiết</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const player = useState('player')
const selectedBoss = ref(null)
const isBattling = ref(false)
const battleTime = ref(0)
const battleProgress = ref(0)

const bossList = [
  {
    id: 'forest_guardian',
    name: 'Thủ Hộ Rừng Xanh',
    title: 'Boss Rừng Sơ Cấp',
    description: 'Một con thú linh khổng lồ canh giữ khu rừng. Mặc dù hung dữ nhưng phần thưởng rất hấp dẫn.',
    icon: '🐻',
    level: 5,
    realm: 'Luyện Khí Ngũ Trọng',
    minLevel: 3,
    maxHp: 1000,
    currentHp: 1000,
    attack: 80,
    expReward: 200,
    spiritStoneReward: 50,
    dropChance: 30
  },
  {
    id: 'mountain_spirit',
    name: 'Sơn Thần Linh Khí',
    title: 'Boss Núi Linh Khí',
    description: 'Linh thể của núi linh khí, có sức mạnh khủng khiếp. Chỉ những tu sĩ mạnh mới có thể đánh bại.',
    icon: '⛰️',
    level: 8,
    realm: 'Trúc Cơ Nhất Trọng',
    minLevel: 6,
    maxHp: 2000,
    currentHp: 2000,
    attack: 150,
    expReward: 500,
    spiritStoneReward: 120,
    dropChance: 45
  },
  {
    id: 'demon_lord',
    name: 'Ma Vương Thung Lũng',
    title: 'Boss Thung Lũng Yêu Ma',
    description: 'Ma vương cai trị thung lũng yêu ma. Sức mạnh của hắn vượt xa tưởng tượng của con người.',
    icon: '👹',
    level: 12,
    realm: 'Trúc Cơ Tam Trọng',
    minLevel: 10,
    maxHp: 5000,
    currentHp: 5000,
    attack: 300,
    expReward: 1000,
    spiritStoneReward: 300,
    dropChance: 60
  },
  {
    id: 'celestial_dragon',
    name: 'Thiên Long Tiên Cảnh',
    title: 'Boss Đỉnh Tiên Cảnh',
    description: 'Rồng thiên cổ xưa ngủ trên đỉnh tiên cảnh. Đánh bại nó sẽ mang lại vinh quang vĩnh cửu.',
    icon: '🐉',
    level: 15,
    realm: 'Trúc Cơ Ngũ Trọng',
    minLevel: 13,
    maxHp: 10000,
    currentHp: 10000,
    attack: 600,
    expReward: 2000,
    spiritStoneReward: 600,
    dropChance: 80
  }
]

const selectBoss = (boss) => {
  selectedBoss.value = boss
}

const startBattle = (boss) => {
  if (player.value.level < boss.minLevel || isBattling.value) return
  
  isBattling.value = true
  battleTime.value = 0
  battleProgress.value = 0
  
  // Simulate battle
  const battleInterval = setInterval(() => {
    battleTime.value++
    battleProgress.value = (battleTime.value / 30) * 100 // 30 seconds battle
    
    if (battleTime.value >= 30) {
      // Battle finished
      clearInterval(battleInterval)
      isBattling.value = false
      
      // Calculate damage and rewards
      const damage = Math.floor(boss.attack * 0.1) // 10% of boss attack
      const expGain = Math.floor(boss.expReward * (1 + (player.value.stats?.cultivationBonus || 0)))
      const spiritStoneGain = Math.floor(boss.spiritStoneReward * (1 + (player.value.stats?.spiritStoneBonus || 0)))
      
      // Apply rewards
      player.value.exp += expGain
      // Add spirit stones to inventory or stats
      
      // Reset boss HP
      boss.currentHp = boss.maxHp
      
      console.log(`Đã đánh bại ${boss.name}! Nhận được ${expGain} EXP và ${spiritStoneGain} linh thạch.`)
    }
  }, 1000)
}
</script>
