<template>
  <div class="map-view">
    <GameNavigation />
    
    <div class="map-header">
      <h1 class="map-title">🗺️ Bản Đồ Tu Tiên</h1>
      <p class="map-subtitle">Khám phá các vùng đất huyền bí và tìm kiếm cơ duyên</p>
    </div>

    <div class="map-container">
      <div class="world-map">
        <div class="map-region" 
             v-for="region in mapRegions" 
             :key="region.id"
             :class="[
               'region-card',
               { 'locked': !isRegionUnlocked(region) },
               { 'current': region.id === currentRegion }
             ]"
             @click="selectRegion(region)">
          
          <div class="region-icon">{{ region.icon }}</div>
          <div class="region-info">
            <h3 class="region-name">{{ region.name }}</h3>
            <p class="region-desc">{{ region.description }}</p>
            <div class="region-requirements">
              <span class="requirement">Cấp {{ region.minLevel }}</span>
              <span v-if="region.realmRequired" class="requirement">{{ region.realmRequired }}</span>
            </div>
          </div>
          
          <div class="region-status">
            <span v-if="!isRegionUnlocked(region)" class="status-locked">🔒</span>
            <span v-else-if="region.id === currentRegion" class="status-current">📍</span>
            <span v-else class="status-available">✅</span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="selectedRegion" class="region-details">
      <div class="details-header">
        <h2>{{ selectedRegion.name }}</h2>
        <button @click="enterRegion(selectedRegion)" 
                :disabled="!isRegionUnlocked(selectedRegion)"
                class="enter-btn">
          {{ isRegionUnlocked(selectedRegion) ? 'Vào Khu Vực' : 'Chưa Mở Khóa' }}
        </button>
      </div>
      
      <div class="details-content">
        <div class="region-description">
          <h3>Mô Tả</h3>
          <p>{{ selectedRegion.fullDescription }}</p>
        </div>
        
        <div class="region-rewards">
          <h3>Phần Thưởng</h3>
          <div class="reward-list">
            <div v-for="reward in selectedRegion.rewards" :key="reward.type" class="reward-item">
              <span class="reward-icon">{{ reward.icon }}</span>
              <span class="reward-text">{{ reward.description }}</span>
            </div>
          </div>
        </div>
        
        <div class="region-monsters">
          <h3>Quái Vật</h3>
          <div class="monster-list">
            <div v-for="monster in selectedRegion.monsters" :key="monster.name" class="monster-item">
              <span class="monster-icon">{{ monster.icon }}</span>
              <span class="monster-name">{{ monster.name }}</span>
              <span class="monster-level">Lv.{{ monster.level }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useGameView } from '~/composables/useGameView'

const { switchView } = useGameView()
const player = useState('player')
const currentRegion = ref('forest')
const selectedRegion = ref(null)

// Debug logging
onMounted(() => {
  console.log('Map view mounted')
  console.log('Player data:', player.value)
})

const mapRegions = ref([
  {
    id: 'forest',
    name: 'Rừng Huyền Bí',
    description: 'Rừng cổ đại đầy bí ẩn',
    fullDescription: 'Một khu rừng cổ đại với những cây cổ thụ cao vút và những sinh vật huyền bí. Nơi đây chứa đựng nhiều bí mật và cơ duyên tu luyện.',
    icon: '🌲',
    minLevel: 1,
    realmRequired: null,
    rewards: [
      { type: 'exp', icon: '⚡', description: 'EXP: 50-100' },
      { type: 'items', icon: '🍃', description: 'Lá Thần' },
      { type: 'gold', icon: '💰', description: 'Vàng: 10-20' }
    ],
    monsters: [
      { name: 'Thỏ Linh', icon: '🐰', level: 1 },
      { name: 'Chim Hỏa', icon: '🔥', level: 2 },
      { name: 'Cây Ma', icon: '🌳', level: 3 }
    ]
  },
  {
    id: 'mountain',
    name: 'Núi Thiên Sơn',
    description: 'Đỉnh núi cao chót vót',
    fullDescription: 'Ngọn núi cao nhất trong vùng, nơi có thể cảm nhận được khí linh dày đặc. Tại đây có nhiều đan dược quý hiếm.',
    icon: '⛰️',
    minLevel: 10,
    realmRequired: 'Trúc Cơ',
    rewards: [
      { type: 'exp', icon: '⚡', description: 'EXP: 200-400' },
      { type: 'items', icon: '💎', description: 'Đan Dược' },
      { type: 'gold', icon: '💰', description: 'Vàng: 50-100' }
    ],
    monsters: [
      { name: 'Hổ Linh', icon: '🐅', level: 10 },
      { name: 'Đại Bàng', icon: '🦅', level: 12 },
      { name: 'Rồng Đất', icon: '🐉', level: 15 }
    ]
  },
  {
    id: 'cave',
    name: 'Hang Động Ma Quỷ',
    description: 'Hang động tối tăm nguy hiểm',
    fullDescription: 'Một hang động sâu thẳm chứa đựng những bí mật cổ xưa. Nơi đây có nhiều ma quỷ và bảo vật quý hiếm.',
    icon: '🕳️',
    minLevel: 20,
    realmRequired: 'Kim Đan',
    rewards: [
      { type: 'exp', icon: '⚡', description: 'EXP: 500-1000' },
      { type: 'items', icon: '💀', description: 'Xương Ma' },
      { type: 'gold', icon: '💰', description: 'Vàng: 200-500' }
    ],
    monsters: [
      { name: 'Ma Quỷ', icon: '👻', level: 20 },
      { name: 'Skeleton', icon: '💀', level: 22 },
      { name: 'Lich', icon: '🧙', level: 25 }
    ]
  },
  {
    id: 'palace',
    name: 'Cung Điện Tiên',
    description: 'Cung điện của các vị tiên',
    fullDescription: 'Một cung điện lộng lẫy trên mây, nơi ở của các vị tiên. Chỉ có những tu sĩ mạnh mẽ nhất mới có thể vào được.',
    icon: '🏰',
    minLevel: 50,
    realmRequired: 'Hóa Thần',
    rewards: [
      { type: 'exp', icon: '⚡', description: 'EXP: 2000-5000' },
      { type: 'items', icon: '👑', description: 'Thần Khí' },
      { type: 'gold', icon: '💰', description: 'Vàng: 1000-2000' }
    ],
    monsters: [
      { name: 'Tiên Nữ', icon: '🧚', level: 50 },
      { name: 'Thiên Binh', icon: '⚔️', level: 55 },
      { name: 'Thiên Tướng', icon: '🛡️', level: 60 }
    ]
  }
])

const isRegionUnlocked = (region) => {
  if (!player.value) return false
  const levelCheck = player.value.level >= region.minLevel
  const realmCheck = !region.realmRequired || player.value.realm?.includes(region.realmRequired)
  return levelCheck && realmCheck
}

const selectRegion = (region) => {
  selectedRegion.value = region
}

const enterRegion = (region) => {
  if (isRegionUnlocked(region)) {
    currentRegion.value = region.id
    // TODO: Implement region entry logic
    console.log(`Entering region: ${region.name}`)
  }
}
</script>

<style scoped>
.map-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  padding: 2rem;
}

.map-header {
  text-align: center;
  margin-bottom: 2rem;
}

.map-title {
  font-size: 2.5rem;
  font-weight: bold;
  background: linear-gradient(45deg, #3b82f6, #1d4ed8);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
}

.map-subtitle {
  font-size: 1.1rem;
  color: #9ca3af;
}

.map-container {
  max-width: 1200px;
  margin: 0 auto;
}

.world-map {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.region-card {
  background: rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  gap: 1rem;
}

.region-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.region-card.locked {
  opacity: 0.5;
  cursor: not-allowed;
}

.region-card.current {
  border-color: #fbbf24;
  box-shadow: 0 0 20px rgba(251, 191, 36, 0.3);
}

.region-icon {
  font-size: 3rem;
}

.region-info {
  flex: 1;
}

.region-name {
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.region-desc {
  font-size: 0.9rem;
  color: #9ca3af;
  margin-bottom: 0.5rem;
}

.region-requirements {
  display: flex;
  gap: 0.5rem;
}

.requirement {
  background: rgba(59, 130, 246, 0.2);
  color: #60a5fa;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.8rem;
}

.region-status {
  font-size: 1.5rem;
}

.status-locked {
  color: #ef4444;
}

.status-current {
  color: #fbbf24;
}

.status-available {
  color: #10b981;
}

.region-details {
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 2rem;
  backdrop-filter: blur(10px);
}

.details-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.details-header h2 {
  font-size: 1.8rem;
  color: #fbbf24;
}

.enter-btn {
  background: linear-gradient(45deg, #10b981, #059669);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.enter-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
}

.enter-btn:disabled {
  background: #6b7280;
  cursor: not-allowed;
}

.details-content {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 2rem;
}

.details-content h3 {
  font-size: 1.2rem;
  color: #fbbf24;
  margin-bottom: 1rem;
}

.reward-list, .monster-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.reward-item, .monster-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 0.25rem;
  margin-bottom: 0.5rem;
}

.reward-icon, .monster-icon {
  font-size: 1.2rem;
}

.monster-level {
  margin-left: auto;
  color: #fbbf24;
  font-weight: bold;
}

@media (max-width: 768px) {
  .details-content {
    grid-template-columns: 1fr;
  }
  
  .world-map {
    grid-template-columns: 1fr;
  }
}
</style>
