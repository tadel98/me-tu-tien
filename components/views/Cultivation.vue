<template>
  <div class="cultivation-view">
    <GameNavigation />
    
    <div class="cultivation-header">
      <h1 class="cultivation-title">🧘 Tu Luyện</h1>
      <p class="cultivation-subtitle">Tăng cường tu vi và đạt được cảnh giới cao hơn</p>
    </div>

    <div class="cultivation-content">
      <div class="cultivation-methods">
        <h2 class="section-title">Phương Pháp Tu Luyện</h2>
        
        <div class="methods-grid">
          <div 
            v-for="method in cultivationMethods" 
            :key="method.id"
            :class="['method-card', { 'active': activeMethod === method.id }]"
            @click="selectMethod(method)">
            
            <div class="method-icon">{{ method.icon }}</div>
            <div class="method-info">
              <h3 class="method-name">{{ method.name }}</h3>
              <p class="method-description">{{ method.description }}</p>
              <div class="method-stats">
                <div class="stat-item">
                  <span class="stat-icon">⚡</span>
                  <span class="stat-value">+{{ method.expRate }}/s</span>
                </div>
                <div class="stat-item">
                  <span class="stat-icon">💎</span>
                  <span class="stat-value">{{ method.spiritCost }}/s</span>
                </div>
              </div>
            </div>
            
            <div class="method-status">
              <span v-if="method.unlocked" class="status-unlocked">✅</span>
              <span v-else class="status-locked">🔒</span>
            </div>
          </div>
        </div>
      </div>

      <div class="cultivation-panel">
        <div class="current-method">
          <h3>Phương Pháp Hiện Tại</h3>
          <div v-if="selectedMethod" class="method-display">
            <div class="method-icon-large">{{ selectedMethod.icon }}</div>
            <div class="method-details">
              <h4>{{ selectedMethod.name }}</h4>
              <p>{{ selectedMethod.fullDescription }}</p>
            </div>
          </div>
        </div>

        <div class="cultivation-controls">
          <button 
            @click="toggleCultivation"
            :class="['cultivation-btn', { 'active': isCultivating }]"
            :disabled="!selectedMethod?.unlocked">
            {{ isCultivating ? 'Dừng Tu Luyện' : 'Bắt Đầu Tu Luyện' }}
          </button>
          
          <div class="cultivation-timer" v-if="isCultivating">
            <div class="timer-display">
              <span class="timer-icon">⏱️</span>
              <span class="timer-text">{{ formatTime(cultivationTime) }}</span>
            </div>
          </div>
        </div>

        <div class="cultivation-progress">
          <h3>Tiến Trình Tu Luyện</h3>
          <div class="progress-stats">
            <div class="stat-row">
              <span class="stat-label">EXP/giây:</span>
              <span class="stat-value">{{ cultivationRate }}/s</span>
            </div>
            <div class="stat-row">
              <span class="stat-label">Linh khí/giây:</span>
              <span class="stat-value">{{ spiritConsumption }}/s</span>
            </div>
            <div class="stat-row">
              <span class="stat-label">Thời gian còn lại:</span>
              <span class="stat-value">{{ timeToNextLevel }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="cultivation-tips">
      <h2 class="section-title">Mẹo Tu Luyện</h2>
      <div class="tips-list">
        <div v-for="tip in cultivationTips" :key="tip.id" class="tip-item">
          <div class="tip-icon">{{ tip.icon }}</div>
          <div class="tip-content">
            <h4>{{ tip.title }}</h4>
            <p>{{ tip.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useGameView } from '~/composables/useGameView'

const { switchView } = useGameView()
const player = useState('player')
const activeMethod = ref('meditation')
const selectedMethod = ref(null)
const isCultivating = ref(false)
const cultivationTime = ref(0)

// Debug logging
onMounted(() => {
  console.log('Cultivation view mounted')
  console.log('Player data:', player.value)
})

let cultivationInterval = null

const cultivationMethods = ref([
  {
    id: 'meditation',
    name: 'Thiền Định',
    description: 'Tu luyện cơ bản',
    fullDescription: 'Phương pháp tu luyện cơ bản nhất, phù hợp cho người mới bắt đầu. Tập trung tinh thần để hấp thụ linh khí từ thiên nhiên.',
    icon: '🧘',
    expRate: 10,
    spiritCost: 5,
    unlocked: true,
    levelRequired: 1
  },
  {
    id: 'breathing',
    name: 'Hô Hấp Pháp',
    description: 'Tu luyện nâng cao',
    fullDescription: 'Phương pháp tu luyện thông qua việc điều hòa hơi thở, giúp tăng cường khả năng hấp thụ linh khí.',
    icon: '💨',
    expRate: 25,
    spiritCost: 10,
    unlocked: true,
    levelRequired: 5
  },
  {
    id: 'circulation',
    name: 'Vận Chuyển Chu Thiên',
    description: 'Tu luyện chuyên sâu',
    fullDescription: 'Phương pháp tu luyện cao cấp, vận chuyển linh khí theo chu thiên trong cơ thể để tăng cường tu vi.',
    icon: '🌀',
    expRate: 50,
    spiritCost: 20,
    unlocked: true,
    levelRequired: 10
  },
  {
    id: 'enlightenment',
    name: 'Ngộ Đạo',
    description: 'Tu luyện tối cao',
    fullDescription: 'Phương pháp tu luyện tối cao, đòi hỏi sự giác ngộ sâu sắc về Đại Đạo. Chỉ dành cho những tu sĩ đã đạt cảnh giới cao.',
    icon: '✨',
    expRate: 100,
    spiritCost: 50,
    unlocked: false,
    levelRequired: 20
  }
])

const cultivationTips = ref([
  {
    id: 'tip1',
    icon: '💡',
    title: 'Chọn Phương Pháp Phù Hợp',
    description: 'Mỗi phương pháp tu luyện có tốc độ và chi phí khác nhau. Hãy chọn phương pháp phù hợp với level hiện tại.'
  },
  {
    id: 'tip2',
    icon: '⏰',
    title: 'Tu Luyện Đều Đặn',
    description: 'Tu luyện đều đặn mỗi ngày sẽ giúp bạn tiến bộ nhanh hơn. Hãy dành thời gian tu luyện mỗi khi có thể.'
  },
  {
    id: 'tip3',
    icon: '🎯',
    title: 'Tập Trung Tinh Thần',
    description: 'Khi tu luyện, hãy tập trung tinh thần để đạt hiệu quả tốt nhất. Tránh bị phân tâm bởi những thứ khác.'
  },
  {
    id: 'tip4',
    icon: '⚖️',
    title: 'Cân Bằng Linh Khí',
    description: 'Đảm bảo có đủ linh khí trước khi bắt đầu tu luyện. Thiếu linh khí sẽ làm giảm hiệu quả tu luyện.'
  }
])

const cultivationRate = computed(() => {
  if (!selectedMethod.value) return 0
  const baseRate = selectedMethod.value.expRate
  const bonus = player.value?.stats?.cultivationBonus || 0
  return Math.floor(baseRate * (1 + bonus))
})

const spiritConsumption = computed(() => {
  return selectedMethod.value?.spiritCost || 0
})

const timeToNextLevel = computed(() => {
  if (!player.value || !player.value.expToNextLevel || cultivationRate.value === 0) return 'N/A'
  const expNeeded = player.value.expToNextLevel - (player.value.exp || 0)
  if (expNeeded <= 0) return 'Đã đủ EXP'
  
  const timeInSeconds = expNeeded / cultivationRate.value
  
  if (timeInSeconds < 60) {
    return `${Math.ceil(timeInSeconds)}s`
  } else if (timeInSeconds < 3600) {
    return `${Math.ceil(timeInSeconds / 60)}m`
  } else {
    return `${Math.ceil(timeInSeconds / 3600)}h`
  }
})

const selectMethod = (method) => {
  if (method.unlocked) {
    activeMethod.value = method.id
    selectedMethod.value = method
  }
}

const toggleCultivation = () => {
  if (!selectedMethod.value?.unlocked) return
  
  isCultivating.value = !isCultivating.value
  
  if (isCultivating.value) {
    startCultivation()
  } else {
    stopCultivation()
  }
}

const startCultivation = () => {
  cultivationInterval = setInterval(() => {
    cultivationTime.value++
    
    // Add EXP
    if (player.value) {
      player.value.exp = (player.value.exp || 0) + cultivationRate.value
      
      // Check level up
      if (player.value.exp >= player.value.expToNextLevel) {
        levelUp()
      }
    }
  }, 1000)
}

const stopCultivation = () => {
  if (cultivationInterval) {
    clearInterval(cultivationInterval)
    cultivationInterval = null
  }
}

const levelUp = () => {
  // This would be handled by the main game logic
  console.log('Level up!')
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

onMounted(() => {
  // Select default method
  const defaultMethod = cultivationMethods.value.find(m => m.id === activeMethod.value)
  if (defaultMethod) {
    selectedMethod.value = defaultMethod
  }
})

onUnmounted(() => {
  stopCultivation()
})
</script>

<style scoped>
.cultivation-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  padding: 2rem;
}

.cultivation-header {
  text-align: center;
  margin-bottom: 2rem;
}

.cultivation-title {
  font-size: 2.5rem;
  font-weight: bold;
  background: linear-gradient(45deg, #10b981, #059669);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
}

.cultivation-subtitle {
  font-size: 1.1rem;
  color: #9ca3af;
}

.cultivation-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 3rem;
}

.section-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #fbbf24;
  margin-bottom: 1.5rem;
  text-align: center;
}

.methods-grid {
  display: grid;
  gap: 1rem;
}

.method-card {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  gap: 1rem;
}

.method-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

.method-card.active {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.1);
}

.method-card:not(.active):not(:hover) {
  opacity: 0.7;
}

.method-icon {
  font-size: 2.5rem;
}

.method-info {
  flex: 1;
}

.method-name {
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.method-description {
  font-size: 0.9rem;
  color: #9ca3af;
  margin-bottom: 0.5rem;
}

.method-stats {
  display: flex;
  gap: 1rem;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: rgba(59, 130, 246, 0.2);
  color: #60a5fa;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.8rem;
}

.method-status {
  font-size: 1.5rem;
}

.status-unlocked {
  color: #10b981;
}

.status-locked {
  color: #ef4444;
}

.cultivation-panel {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 2rem;
  backdrop-filter: blur(10px);
}

.current-method {
  margin-bottom: 2rem;
}

.current-method h3 {
  font-size: 1.2rem;
  color: #fbbf24;
  margin-bottom: 1rem;
}

.method-display {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 0.5rem;
  padding: 1rem;
}

.method-icon-large {
  font-size: 3rem;
}

.method-details h4 {
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.method-details p {
  font-size: 0.9rem;
  color: #9ca3af;
}

.cultivation-controls {
  margin-bottom: 2rem;
}

.cultivation-btn {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(45deg, #10b981, #059669);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 1rem;
}

.cultivation-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
}

.cultivation-btn:disabled {
  background: #6b7280;
  cursor: not-allowed;
}

.cultivation-btn.active {
  background: linear-gradient(45deg, #ef4444, #dc2626);
}

.cultivation-timer {
  text-align: center;
}

.timer-display {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 0.5rem;
  padding: 0.75rem;
}

.timer-icon {
  font-size: 1.2rem;
}

.timer-text {
  font-size: 1.1rem;
  font-weight: bold;
  color: #fbbf24;
}

.cultivation-progress h3 {
  font-size: 1.2rem;
  color: #fbbf24;
  margin-bottom: 1rem;
}

.progress-stats {
  space-y: 0.5rem;
}

.stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 0.25rem;
  margin-bottom: 0.5rem;
}

.stat-label {
  color: #9ca3af;
}

.stat-value {
  color: #fbbf24;
  font-weight: bold;
}

.cultivation-tips {
  max-width: 800px;
  margin: 0 auto;
}

.tips-list {
  display: grid;
  gap: 1rem;
}

.tip-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.5rem;
  padding: 1rem;
}

.tip-icon {
  font-size: 1.5rem;
  margin-top: 0.25rem;
}

.tip-content h4 {
  font-size: 1rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  color: #fbbf24;
}

.tip-content p {
  font-size: 0.9rem;
  color: #9ca3af;
  line-height: 1.4;
}

@media (max-width: 768px) {
  .cultivation-content {
    grid-template-columns: 1fr;
  }
  
  .method-card {
    flex-direction: column;
    text-align: center;
  }
  
  .method-display {
    flex-direction: column;
    text-align: center;
  }
}
</style>
