<template>
  <div class="game-home">
    <!-- Player Status Bar -->
    <div class="player-status bg-black/30 p-4 rounded-lg mb-4">
      <div class="flex items-center justify-between mb-2">
        <div class="flex items-center gap-3">
          <img 
            :src="player.avatar" 
            :alt="player.name"
            class="w-12 h-12 rounded-full border-2 border-yellow-400"
          />
          <div>
            <h2 class="text-xl font-bold text-yellow-300">{{ player.name }}</h2>
            <p class="text-sm text-gray-300">{{ player.realm }}</p>
          </div>
        </div>
        <div class="text-right">
          <p class="text-lg font-semibold text-blue-300">Cấp {{ player.level }}</p>
          <p class="text-sm text-gray-400">{{ player.exp }}/{{ player.expToNextLevel }} EXP</p>
        </div>
      </div>
      
      <!-- Experience Bar -->
      <div class="w-full bg-gray-700 rounded-full h-3 mb-2">
        <div 
          class="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
          :style="{ width: expPercentage + '%' }"
        ></div>
      </div>
      
      <!-- Cultivation Rate -->
      <div class="flex justify-between text-sm">
        <span class="text-green-300">Tốc độ tu luyện: +{{ cultivationRate }}/s</span>
        <span class="text-yellow-300">{{ expPercentage.toFixed(1) }}%</span>
      </div>
    </div>

    <!-- Game Tabs -->
    <GameTabs v-model:active="activePanel" />
    
    <!-- Tab Content -->
    <div class="tab-content">
      <CharacterPanel v-if="activePanel === 'character'" />
      <InventoryPanel v-if="activePanel === 'inventory'" />
      <CultivationPanel v-if="activePanel === 'cultivation'" />
      <MapPanel v-if="activePanel === 'map'" />
      <BossPanel v-if="activePanel === 'boss'" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import GameTabs from './GameTabs.vue'
import CharacterPanel from './CharacterPanel.vue'
import InventoryPanel from './InventoryPanel.vue'
import CultivationPanel from './CultivationPanel.vue'
import MapPanel from './MapPanel.vue'
import BossPanel from './BossPanel.vue'

const props = defineProps({
  activePanel: {
    type: String,
    default: 'character'
  }
})

const emit = defineEmits(['update:activePanel'])

const player = useState('player')
const activePanel = computed({
  get: () => props.activePanel,
  set: (value) => emit('update:activePanel', value)
})

const expPercentage = computed(() => {
  if (!player.value || !player.value.expToNextLevel) return 0
  return (player.value.exp / player.value.expToNextLevel) * 100
})

const cultivationRate = computed(() => {
  if (!player.value || !player.value.stats) return 10
  const baseRate = 10
  return Math.floor(baseRate * (1 + (player.value.stats.cultivationBonus || 0)))
})
</script>

<style scoped>
.game-home {
  max-width: 1200px;
  margin: 0 auto;
}

.player-status {
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.tab-content {
  min-height: 400px;
}
</style>
