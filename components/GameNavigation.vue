<template>
  <nav class="game-navigation">
    <div class="nav-container">
      <div class="nav-brand">
        <h1 class="game-title">🌌 Mê Tu Tiên</h1>
      </div>
      
      <div class="nav-menu">
        <button 
          v-for="view in availableViews" 
          :key="view.id"
          @click="() => { console.log('Nav clicked:', view.id); switchView(view.id); }"
          :class="['nav-item', { 'active': currentView === view.id }]">
          <span class="nav-icon">{{ view.icon }}</span>
          <span class="nav-label">{{ view.name }}</span>
        </button>
      </div>
      
      <div class="nav-user">
        <div class="user-info">
          <span class="user-name">{{ player?.name || 'Đạo Hữu' }}</span>
          <span class="user-level">Lv.{{ player?.level || 1 }}</span>
        </div>
        <button @click="handleLogout" class="logout-btn">
          <span class="logout-icon">🚪</span>
          <span class="logout-text">Đăng Xuất</span>
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useGameView } from '~/composables/useGameView'
import { useAuth } from '~/composables/useAuth'

const { currentView, switchView } = useGameView()
const { logout } = useAuth()
const player = useState('player')

// Ensure player data is available
onMounted(() => {
  if (!player.value) {
    const { initPlayerState } = useAuth()
    initPlayerState()
  }
})

const availableViews = [
  { id: 'Home', name: 'Trang Chủ', icon: '🏠' },
  { id: 'Character', name: 'Nhân Vật', icon: '👤' },
  { id: 'Cultivation', name: 'Tu Luyện', icon: '🧘' },
  { id: 'Map', name: 'Bản Đồ', icon: '🗺️' },
  { id: 'Shop', name: 'Cửa Hàng', icon: '🏪' },
  { id: 'Test', name: 'Test', icon: '🧪' },
  { id: 'SimpleTest', name: 'Simple', icon: '⚡' }
]

const handleLogout = () => {
  logout()
  navigateTo('/auth')
}
</script>

<style scoped>
.game-navigation {
  background: rgba(0, 0, 0, 0.9);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
}

.nav-brand {
  flex-shrink: 0;
}

.game-title {
  font-size: 1.5rem;
  font-weight: bold;
  background: linear-gradient(45deg, #fbbf24, #f59e0b);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
}

.nav-menu {
  display: flex;
  gap: 0.5rem;
  flex: 1;
  justify-content: center;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.nav-item.active {
  background: linear-gradient(45deg, #3b82f6, #1d4ed8);
  border-color: #3b82f6;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.nav-icon {
  font-size: 1.2rem;
}

.nav-label {
  font-weight: 500;
}

.nav-user {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;
}

.user-name {
  font-weight: bold;
  color: #fbbf24;
  font-size: 0.9rem;
}

.user-level {
  font-size: 0.8rem;
  color: #9ca3af;
}

.logout-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #fca5a5;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.logout-btn:hover {
  background: rgba(239, 68, 68, 0.2);
  transform: translateY(-2px);
}

.logout-icon {
  font-size: 1rem;
}

.logout-text {
  font-weight: 500;
}

@media (max-width: 768px) {
  .nav-container {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }
  
  .nav-menu {
    order: 2;
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .nav-user {
    order: 3;
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .user-info {
    align-items: center;
  }
  
  .nav-item {
    padding: 0.5rem 1rem;
    font-size: 0.8rem;
  }
  
  .nav-label {
    display: none;
  }
}
</style>
