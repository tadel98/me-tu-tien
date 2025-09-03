<template>
  <div class="test-view">
    <GameNavigation />
    
    <div class="test-content">
      <h1>🧪 Test View</h1>
      <p>Nếu bạn thấy nội dung này, nghĩa là view switching đang hoạt động!</p>
      
      <div class="test-info">
        <h2>Thông tin Test</h2>
        <p>Current View: <strong>{{ currentView }}</strong></p>
        <p>Player Name: <strong>{{ player?.name || 'Không có' }}</strong></p>
        <p>Player Level: <strong>{{ player?.level || 'Không có' }}</strong></p>
      </div>
      
      <div class="test-buttons">
        <button @click="switchView('Home')" class="test-btn">Về Home</button>
        <button @click="switchView('Character')" class="test-btn">Về Character</button>
        <button @click="switchView('Shop')" class="test-btn">Về Shop</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useGameView } from '~/composables/useGameView'

const { currentView, switchView } = useGameView()
const player = useState('player')

onMounted(() => {
  console.log('TestView mounted!')
  console.log('Current view:', currentView.value)
  console.log('Player data:', player.value)
})
</script>

<style scoped>
.test-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  padding: 2rem;
}

.test-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.test-content h1 {
  font-size: 3rem;
  color: #ffc27a;
  margin-bottom: 1rem;
}

.test-content p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: #ccc;
}

.test-info {
  background: rgba(0, 0, 0, 0.5);
  border-radius: 12px;
  padding: 2rem;
  margin: 2rem 0;
  border: 1px solid #333;
}

.test-info h2 {
  color: #ffc27a;
  margin-bottom: 1rem;
}

.test-info p {
  margin: 0.5rem 0;
  font-size: 1rem;
}

.test-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.test-btn {
  padding: 1rem 2rem;
  background: linear-gradient(45deg, #4ade80, #22c55e);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.test-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(74, 222, 128, 0.3);
}
</style>
