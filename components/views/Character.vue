<template>
  <div class="character-interface">
    <!-- Navigation -->
    <GameNavigation />
    
    <!-- Main Character Content -->
    <div class="character-content">
      <!-- Header -->
      <div class="character-header">
        <h1>🏮 Thông Tin Nhân Vật</h1>
        <p class="subtitle">Quản lý thông tin tu luyện và phát triển nhân vật</p>
      </div>

      <!-- Character Overview -->
      <div class="character-overview">
        <!-- Avatar Section -->
        <div class="avatar-section">
          <div class="avatar-container">
            <img 
              :src="player?.avatar || defaultAvatar" 
              :alt="player?.name || 'Avatar'"
              class="character-avatar"
            />
            <div class="avatar-overlay">
              <button @click="changeAvatar" class="avatar-btn">
                <span class="icon">📷</span>
                Đổi Avatar
              </button>
            </div>
          </div>
          
          <!-- Basic Info -->
          <div class="basic-info">
            <h2 class="character-name">{{ player?.name || 'Đạo Hữu Vô Danh' }}</h2>
            <div class="level-badge">
              <span class="level-text">Cấp {{ player?.level || 1 }}</span>
            </div>
          </div>
        </div>

        <!-- Stats Overview -->
        <div class="stats-overview">
          <div class="stat-card">
            <div class="stat-icon">⚔️</div>
            <div class="stat-info">
              <div class="stat-label">Cảnh Giới</div>
              <div class="stat-value">{{ player?.realm || 'Luyện Khí Nhất Trọng' }}</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">🔄</div>
            <div class="stat-info">
              <div class="stat-label">Chuyển Sinh</div>
              <div class="stat-value">{{ reincarnationInfo?.title || 'Phàm Cảnh' }}</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">💰</div>
            <div class="stat-info">
              <div class="stat-label">Vàng</div>
              <div class="stat-value">{{ formatNumber(player?.gold || 0) }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Detailed Stats -->
      <div class="detailed-stats">
        <div class="stats-grid">
          <!-- Experience -->
          <div class="stat-item">
            <div class="stat-header">
              <span class="stat-icon">⭐</span>
              <span class="stat-title">Kinh Nghiệm</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: expPercentage + '%' }"></div>
            </div>
            <div class="stat-details">
              {{ formatNumber(player?.exp || 0) }} / {{ formatNumber(player?.expToNextLevel || 100) }}
            </div>
          </div>

          <!-- Health -->
          <div class="stat-item">
            <div class="stat-header">
              <span class="stat-icon">❤️</span>
              <span class="stat-title">Máu</span>
            </div>
            <div class="progress-bar health-bar">
              <div class="progress-fill health-fill" :style="{ width: healthPercentage + '%' }"></div>
            </div>
            <div class="stat-details">
              {{ player?.health || 100 }} / {{ player?.maxHealth || 100 }}
            </div>
          </div>

          <!-- Spirit -->
          <div class="stat-item">
            <div class="stat-header">
              <span class="stat-icon">💫</span>
              <span class="stat-title">Linh Khí</span>
            </div>
            <div class="progress-bar spirit-bar">
              <div class="progress-fill spirit-fill" :style="{ width: spiritPercentage + '%' }"></div>
            </div>
            <div class="stat-details">
              {{ player?.spirit || 50 }} / {{ player?.maxSpirit || 50 }}
            </div>
          </div>
        </div>

        <!-- Attributes -->
        <div class="attributes-section">
          <h3>📊 Thuộc Tính</h3>
          <div class="attributes-grid">
            <div class="attribute-item">
              <span class="attr-icon">💪</span>
              <span class="attr-name">Sức Mạnh</span>
              <span class="attr-value">{{ player?.stats?.strength || 10 }}</span>
            </div>
            <div class="attribute-item">
              <span class="attr-icon">🛡️</span>
              <span class="attr-name">Phòng Thủ</span>
              <span class="attr-value">{{ player?.stats?.defense || 8 }}</span>
            </div>
            <div class="attribute-item">
              <span class="attr-icon">⚡</span>
              <span class="attr-name">Tốc Độ</span>
              <span class="attr-value">{{ player?.stats?.speed || 12 }}</span>
            </div>
            <div class="attribute-item">
              <span class="attr-icon">🧠</span>
              <span class="attr-name">Trí Tuệ</span>
              <span class="attr-value">{{ player?.stats?.intelligence || 15 }}</span>
            </div>
          </div>
        </div>

        <!-- Bonuses -->
        <div class="bonuses-section">
          <h3>🎯 Tăng Cường</h3>
          <div class="bonuses-grid">
            <div class="bonus-item">
              <span class="bonus-icon">🌱</span>
              <span class="bonus-name">Tu Luyện</span>
              <span class="bonus-value">+{{ Math.round((player?.stats?.cultivationBonus || 0.1) * 100) }}%</span>
            </div>
            <div class="bonus-item">
              <span class="bonus-icon">💎</span>
              <span class="bonus-name">Linh Thạch</span>
              <span class="bonus-value">+{{ Math.round((player?.stats?.spiritStoneBonus || 0.05) * 100) }}%</span>
            </div>
            <div class="bonus-item">
              <span class="bonus-icon">🎁</span>
              <span class="bonus-name">Rơi Đồ</span>
              <span class="bonus-value">+{{ Math.round((player?.stats?.dropBoost || 0.03) * 100) }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="action-buttons">
        <button @click="switchToHome" class="action-btn primary">
          <span class="btn-icon">🏠</span>
          Về Trang Chủ
        </button>
        <button @click="switchView('Cultivation')" class="action-btn">
          <span class="btn-icon">🧘</span>
          Tu Luyện
        </button>
        <button @click="switchView('Shop')" class="action-btn">
          <span class="btn-icon">🛒</span>
          Cửa Hàng
        </button>
      </div>
    </div>
    
    <!-- Player Activity Panel -->
    <PlayerActivityPanel />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useGameView } from '~/composables/useGameView'
import { getReincarnationRealm } from '~/gamedata/realms'
import PlayerActivityPanel from '~/components/PlayerActivityPanel.vue'

const { switchView } = useGameView()
const player = useState('player')

// Default avatar
const defaultAvatar = 'https://i.pinimg.com/736x/a7/6a/5a/a76a5a3a3a830f3687af369796e6a143.jpg'

// Computed properties
const expPercentage = computed(() => {
  if (!player.value?.expToNextLevel || player.value.expToNextLevel === 0) return 0
  return Math.min((player.value.exp / player.value.expToNextLevel) * 100, 100)
})

const healthPercentage = computed(() => {
  if (!player.value?.maxHealth || player.value.maxHealth === 0) return 100
  return Math.min((player.value.health / player.value.maxHealth) * 100, 100)
})

const spiritPercentage = computed(() => {
  if (!player.value?.maxSpirit || player.value.maxSpirit === 0) return 100
  return Math.min((player.value.spirit / player.value.maxSpirit) * 100, 100)
})

const reincarnationInfo = computed(() => {
  if (!player.value?.reincarnationRealm) return null
  return getReincarnationRealm(player.value.reincarnationRealm)
})

// Utility functions
const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

// Action functions
const changeAvatar = () => {
  // TODO: Implement avatar change functionality
  console.log('Change avatar clicked')
  alert('Tính năng đổi avatar sẽ được phát triển!')
}

const switchToHome = () => {
  switchView('Home')
}

onMounted(() => {
  console.log('Character component mounted!')
  console.log('Player data:', player.value)
})
</script>

<style scoped>
.character-interface {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  padding: 1rem;
}

.character-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

/* Header */
.character-header {
  text-align: center;
  margin-bottom: 3rem;
}

.character-header h1 {
  color: #ffc27a;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  text-shadow: 0 0 20px rgba(255, 194, 122, 0.3);
}

.subtitle {
  color: #ccc;
  font-size: 1.1rem;
  opacity: 0.8;
}

/* Character Overview */
.character-overview {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
  margin-bottom: 3rem;
}

/* Avatar Section */
.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.avatar-container {
  position: relative;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #ffc27a;
  box-shadow: 0 0 30px rgba(255, 194, 122, 0.3);
}

.character-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  padding: 1rem;
  display: flex;
  justify-content: center;
}

.avatar-btn {
  background: rgba(255, 194, 122, 0.9);
  color: #000;
  border: none;
  border-radius: 20px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.avatar-btn:hover {
  background: #ffc27a;
  transform: translateY(-2px);
}

.basic-info {
  text-align: center;
}

.character-name {
  color: #ffc27a;
  font-size: 1.8rem;
  margin-bottom: 1rem;
  text-shadow: 0 0 10px rgba(255, 194, 122, 0.3);
}

.level-badge {
  background: linear-gradient(45deg, #4ade80, #22c55e);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  display: inline-block;
  box-shadow: 0 4px 15px rgba(74, 222, 128, 0.3);
}

/* Stats Overview */
.stats-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.stat-card {
  background: rgba(0, 0, 0, 0.6);
  border: 1px solid #333;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s ease;
}

.stat-card:hover {
  border-color: #ffc27a;
  box-shadow: 0 0 20px rgba(255, 194, 122, 0.2);
}

.stat-icon {
  font-size: 2rem;
}

.stat-info {
  flex: 1;
}

.stat-label {
  color: #ccc;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.stat-value {
  color: #ffc27a;
  font-size: 1.1rem;
  font-weight: 600;
}

/* Detailed Stats */
.detailed-stats {
  background: rgba(0, 0, 0, 0.4);
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid #333;
}

.stats-grid {
  display: grid;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-item {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  border: 1px solid #444;
}

.stat-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.stat-icon {
  font-size: 1.2rem;
}

.stat-title {
  color: #ffc27a;
  font-weight: 600;
  font-size: 1.1rem;
}

.progress-bar {
  width: 100%;
  height: 12px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4ade80, #22c55e);
  border-radius: 6px;
  transition: width 0.3s ease;
}

.health-bar .progress-fill {
  background: linear-gradient(90deg, #ef4444, #dc2626);
}

.spirit-bar .progress-fill {
  background: linear-gradient(90deg, #3b82f6, #1d4ed8);
}

.stat-details {
  color: #ccc;
  font-size: 0.9rem;
  text-align: right;
}

/* Attributes Section */
.attributes-section, .bonuses-section {
  margin-bottom: 2rem;
}

.attributes-section h3, .bonuses-section h3 {
  color: #ffc27a;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.attributes-grid, .bonuses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.attribute-item, .bonus-item {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid #444;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.3s ease;
}

.attribute-item:hover, .bonus-item:hover {
  border-color: #ffc27a;
  box-shadow: 0 0 15px rgba(255, 194, 122, 0.1);
}

.attr-icon, .bonus-icon {
  font-size: 1.2rem;
}

.attr-name, .bonus-name {
  flex: 1;
  color: #ccc;
  font-size: 0.9rem;
}

.attr-value, .bonus-value {
  color: #ffc27a;
  font-weight: 600;
  font-size: 1rem;
}

/* Action Buttons */
.action-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.action-btn {
  background: rgba(0, 0, 0, 0.6);
  border: 1px solid #4ade80;
  border-radius: 12px;
  padding: 1rem 2rem;
  color: #4ade80;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  min-width: 150px;
  justify-content: center;
}

.action-btn:hover {
  background: rgba(74, 222, 128, 0.1);
  border-color: #4ade80;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(74, 222, 128, 0.2);
}

.action-btn.primary {
  background: rgba(255, 194, 122, 0.1);
  border-color: #ffc27a;
  color: #ffc27a;
}

.action-btn.primary:hover {
  background: rgba(255, 194, 122, 0.2);
  box-shadow: 0 4px 15px rgba(255, 194, 122, 0.2);
}

.btn-icon {
  font-size: 1.1rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .character-overview {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .stats-overview {
    grid-template-columns: 1fr;
  }
  
  .attributes-grid, .bonuses-grid {
    grid-template-columns: 1fr;
  }
  
  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .action-btn {
    width: 100%;
    max-width: 300px;
  }
}
</style>