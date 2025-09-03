<template>
  <div class="home-view">
    <GameNavigation />
    
    <div class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">🌌 Mê Tu Tiên</h1>
        <p class="hero-subtitle">Hành trình tu luyện vô tận đang chờ đón bạn</p>
        
        <div class="hero-stats">
          <div class="stat-card">
            <div class="stat-icon">⚡</div>
            <div class="stat-info">
              <div class="stat-value">{{ player?.level || 1 }}</div>
              <div class="stat-label">Cấp Độ</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">🏆</div>
            <div class="stat-info">
              <div class="stat-value">{{ currentReincarnationRealm?.title || 'Phàm cảnh' }}</div>
              <div class="stat-label">Cảnh Giới Chuyển Sinh</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">💎</div>
            <div class="stat-info">
              <div class="stat-value">{{ (player?.exp || 0).toLocaleString() }}</div>
              <div class="stat-label">EXP</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="quick-actions">
      <h2 class="section-title">Hành Động Nhanh</h2>
      <div class="action-grid">
        <button @click="switchView('Cultivation')" class="action-card cultivation">
          <div class="action-icon">🧘</div>
          <div class="action-title">Tu Luyện</div>
          <div class="action-desc">Tăng cường tu vi</div>
        </button>
        
        <button @click="switchView('Map')" class="action-card map">
          <div class="action-icon">🗺️</div>
          <div class="action-title">Bản Đồ</div>
          <div class="action-desc">Khám phá thế giới</div>
        </button>
        
        <button @click="switchView('Shop')" class="action-card shop">
          <div class="action-icon">🏪</div>
          <div class="action-title">Cửa Hàng</div>
          <div class="action-desc">Mua sắm trang bị</div>
        </button>
        
        <button @click="switchView('Character')" class="action-card character">
          <div class="action-icon">👤</div>
          <div class="action-title">Nhân Vật</div>
          <div class="action-desc">Xem thông tin</div>
        </button>
      </div>
    </div>

    <div class="recent-activity">
      <h2 class="section-title">Hoạt Động Gần Đây</h2>
      <div class="activity-list">
        <div class="activity-item">
          <div class="activity-icon">⚡</div>
          <div class="activity-content">
            <div class="activity-title">Tu luyện thành công</div>
            <div class="activity-time">2 phút trước</div>
          </div>
        </div>
        
        <div class="activity-item">
          <div class="activity-icon">🎯</div>
          <div class="activity-content">
            <div class="activity-title">Hoàn thành nhiệm vụ</div>
            <div class="activity-time">1 giờ trước</div>
          </div>
        </div>
        
        <div class="activity-item">
          <div class="activity-icon">💎</div>
          <div class="activity-content">
            <div class="activity-title">Nhận thưởng EXP</div>
            <div class="activity-time">3 giờ trước</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useGameView } from '~/composables/useGameView'
import { REINCARNATION_REALMS, getReincarnationRealm } from '~/gamedata/realms'

const { switchView } = useGameView()
const player = useState('player')

// Get current reincarnation realm info
const currentReincarnationRealm = computed(() => {
  const realmId = player.value?.reincarnationRealm || 0
  return getReincarnationRealm(realmId)
})

// Debug logging
onMounted(() => {
  console.log('Home view mounted')
  console.log('Player data:', player.value)
})
</script>

<style scoped>
.home-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  padding: 2rem;
}

.hero-section {
  text-align: center;
  margin-bottom: 3rem;
}

.hero-title {
  font-size: 3rem;
  font-weight: bold;
  background: linear-gradient(45deg, #fbbf24, #f59e0b, #d97706);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: #9ca3af;
  margin-bottom: 2rem;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  max-width: 800px;
  margin: 0 auto;
}

.stat-card {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  backdrop-filter: blur(10px);
}

.stat-icon {
  font-size: 2rem;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: bold;
  color: #fbbf24;
}

.stat-label {
  font-size: 0.9rem;
  color: #9ca3af;
}

.section-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #fbbf24;
  margin-bottom: 1.5rem;
  text-align: center;
}

.quick-actions {
  margin-bottom: 3rem;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  max-width: 1000px;
  margin: 0 auto;
}

.action-card {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.action-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.action-card.cultivation:hover {
  border-color: #10b981;
  box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
}

.action-card.map:hover {
  border-color: #3b82f6;
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
}

.action-card.shop:hover {
  border-color: #f59e0b;
  box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
}

.action-card.character:hover {
  border-color: #8b5cf6;
  box-shadow: 0 10px 25px rgba(139, 92, 246, 0.3);
}

.action-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.action-title {
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.action-desc {
  font-size: 0.9rem;
  color: #9ca3af;
}

.recent-activity {
  max-width: 600px;
  margin: 0 auto;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1rem;
}

.activity-icon {
  font-size: 1.5rem;
}

.activity-title {
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.activity-time {
  font-size: 0.8rem;
  color: #9ca3af;
}
</style>
