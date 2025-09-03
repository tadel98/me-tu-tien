<template>
  <div class="shop-view">
    <GameNavigation />
    
    <div class="shop-header">
      <h1 class="shop-title">🏪 Cửa Hàng Tu Tiên</h1>
      <p class="shop-subtitle">Mua sắm trang bị và đan dược để tăng cường sức mạnh</p>
      
      <div class="player-gold">
        <span class="gold-icon">💰</span>
        <span class="gold-amount">{{ (player?.gold || 0).toLocaleString() }} Vàng</span>
      </div>
    </div>

    <div class="shop-tabs">
      <button 
        v-for="category in categories" 
        :key="category.id"
        @click="activeCategory = category.id"
        :class="['tab-btn', { active: activeCategory === category.id }]">
        <span class="tab-icon">{{ category.icon }}</span>
        <span class="tab-name">{{ category.name }}</span>
      </button>
    </div>

    <div class="shop-content">
      <div class="items-grid">
        <div 
          v-for="item in filteredItems" 
          :key="item.id"
          :class="['item-card', { 'owned': isItemOwned(item.id) }]"
          @click="selectItem(item)">
          
          <div class="item-image">
            <span class="item-icon">{{ item.icon }}</span>
            <div v-if="isItemOwned(item.id)" class="owned-badge">Đã Có</div>
          </div>
          
          <div class="item-info">
            <h3 class="item-name">{{ item.name }}</h3>
            <p class="item-description">{{ item.description }}</p>
            
            <div class="item-stats">
              <div v-for="stat in item.stats" :key="stat.type" class="stat-item">
                <span class="stat-icon">{{ stat.icon }}</span>
                <span class="stat-value">+{{ stat.value }}</span>
              </div>
            </div>
            
            <div class="item-price">
              <span class="price-icon">💰</span>
              <span class="price-amount">{{ item.price.toLocaleString() }}</span>
            </div>
          </div>
          
          <div class="item-actions">
            <button 
              v-if="!isItemOwned(item.id)"
              @click.stop="buyItem(item)"
              :disabled="!canAfford(item)"
              class="buy-btn">
              {{ canAfford(item) ? 'Mua' : 'Không Đủ Vàng' }}
            </button>
            <button 
              v-else
              @click.stop="useItem(item)"
              class="use-btn">
              Sử Dụng
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="selectedItem" class="item-details">
      <div class="details-header">
        <h2>{{ selectedItem.name }}</h2>
        <button @click="selectedItem = null" class="close-btn">✕</button>
      </div>
      
      <div class="details-content">
        <div class="item-preview">
          <span class="preview-icon">{{ selectedItem.icon }}</span>
        </div>
        
        <div class="item-description-full">
          <h3>Mô Tả</h3>
          <p>{{ selectedItem.fullDescription }}</p>
        </div>
        
        <div class="item-effects">
          <h3>Hiệu Ứng</h3>
          <div class="effects-list">
            <div v-for="effect in selectedItem.effects" :key="effect" class="effect-item">
              <span class="effect-icon">✨</span>
              <span class="effect-text">{{ effect }}</span>
            </div>
          </div>
        </div>
        
        <div class="item-requirements">
          <h3>Yêu Cầu</h3>
          <div class="requirements-list">
            <div v-if="selectedItem.levelRequired" class="requirement-item">
              <span class="req-icon">⚡</span>
              <span class="req-text">Cấp độ {{ selectedItem.levelRequired }}</span>
            </div>
            <div v-if="selectedItem.realmRequired" class="requirement-item">
              <span class="req-icon">🏆</span>
              <span class="req-text">{{ selectedItem.realmRequired }}</span>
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
const activeCategory = ref('weapons')
const selectedItem = ref(null)

// Debug logging
onMounted(() => {
  console.log('Shop view mounted')
  console.log('Player data:', player.value)
})

const categories = ref([
  { id: 'weapons', name: 'Vũ Khí', icon: '⚔️' },
  { id: 'armor', name: 'Giáp Trụ', icon: '🛡️' },
  { id: 'accessories', name: 'Trang Sức', icon: '💍' },
  { id: 'pills', name: 'Đan Dược', icon: '💊' },
  { id: 'materials', name: 'Nguyên Liệu', icon: '🔮' }
])

const shopItems = ref([
  // Vũ Khí
  {
    id: 'iron_sword',
    name: 'Kiếm Sắt',
    description: 'Kiếm sắt cơ bản',
    fullDescription: 'Một thanh kiếm sắt được rèn thủ công, phù hợp cho người mới bắt đầu tu luyện.',
    icon: '⚔️',
    category: 'weapons',
    price: 100,
    levelRequired: 1,
    stats: [
      { type: 'attack', icon: '⚔️', value: 10 }
    ],
    effects: ['Tăng sát thương cơ bản', 'Dễ sử dụng cho người mới']
  },
  {
    id: 'spirit_sword',
    name: 'Kiếm Linh',
    description: 'Kiếm được truyền linh khí',
    fullDescription: 'Thanh kiếm được truyền linh khí, có thể phát ra ánh sáng xanh huyền bí.',
    icon: '🗡️',
    category: 'weapons',
    price: 500,
    levelRequired: 10,
    realmRequired: 'Trúc Cơ',
    stats: [
      { type: 'attack', icon: '⚔️', value: 25 },
      { type: 'spirit', icon: '✨', value: 5 }
    ],
    effects: ['Tăng sát thương cao', 'Tăng linh khí', 'Phát sáng trong bóng tối']
  },
  
  // Giáp Trụ
  {
    id: 'leather_armor',
    name: 'Giáp Da',
    description: 'Giáp da động vật',
    fullDescription: 'Giáp được làm từ da của các loài thú mạnh mẽ, nhẹ và linh hoạt.',
    icon: '🦺',
    category: 'armor',
    price: 150,
    levelRequired: 1,
    stats: [
      { type: 'defense', icon: '🛡️', value: 8 }
    ],
    effects: ['Tăng phòng thủ cơ bản', 'Nhẹ, không ảnh hưởng tốc độ']
  },
  {
    id: 'spirit_armor',
    name: 'Giáp Linh',
    description: 'Giáp được truyền linh khí',
    fullDescription: 'Giáp được rèn từ kim loại quý và truyền linh khí, có khả năng tự phục hồi.',
    icon: '🛡️',
    category: 'armor',
    price: 800,
    levelRequired: 15,
    realmRequired: 'Kim Đan',
    stats: [
      { type: 'defense', icon: '🛡️', value: 20 },
      { type: 'health', icon: '❤️', value: 50 }
    ],
    effects: ['Tăng phòng thủ cao', 'Tăng máu', 'Tự phục hồi chậm']
  },
  
  // Trang Sức
  {
    id: 'power_ring',
    name: 'Nhẫn Sức Mạnh',
    description: 'Nhẫn tăng sức mạnh',
    fullDescription: 'Chiếc nhẫn được chế tác từ đá quý, có thể tăng cường sức mạnh của người đeo.',
    icon: '💍',
    category: 'accessories',
    price: 300,
    levelRequired: 5,
    stats: [
      { type: 'attack', icon: '⚔️', value: 5 },
      { type: 'strength', icon: '💪', value: 3 }
    ],
    effects: ['Tăng sát thương', 'Tăng sức mạnh cơ bản']
  },
  
  // Đan Dược
  {
    id: 'healing_pill',
    name: 'Đan Hồi Máu',
    description: 'Đan dược hồi phục máu',
    fullDescription: 'Đan dược được luyện từ các loại thảo dược quý, có thể hồi phục máu nhanh chóng.',
    icon: '💊',
    category: 'pills',
    price: 50,
    levelRequired: 1,
    stats: [],
    effects: ['Hồi phục 100 máu', 'Sử dụng ngay lập tức']
  },
  {
    id: 'exp_pill',
    name: 'Đan Tăng EXP',
    description: 'Đan dược tăng kinh nghiệm',
    fullDescription: 'Đan dược được luyện từ linh thảo, có thể tăng kinh nghiệm tu luyện.',
    icon: '💎',
    category: 'pills',
    price: 200,
    levelRequired: 3,
    stats: [],
    effects: ['Tăng 500 EXP', 'Tăng tốc độ tu luyện']
  }
])

const filteredItems = computed(() => {
  return shopItems.value.filter(item => item.category === activeCategory.value)
})

const isItemOwned = (itemId) => {
  if (!player.value?.inventory) return false
  return player.value.inventory.some(item => item.id === itemId)
}

const canAfford = (item) => {
  return (player.value?.gold || 0) >= item.price
}

const selectItem = (item) => {
  selectedItem.value = item
}

const buyItem = (item) => {
  if (canAfford(item) && !isItemOwned(item.id)) {
    // Deduct gold
    player.value.gold = (player.value.gold || 0) - item.price
    
    // Add to inventory
    if (!player.value.inventory) {
      player.value.inventory = []
    }
    player.value.inventory.push({
      id: item.id,
      name: item.name,
      icon: item.icon,
      category: item.category
    })
    
    console.log(`Bought ${item.name} for ${item.price} gold`)
  }
}

const useItem = (item) => {
  if (item.category === 'pills') {
    // Apply pill effects
    if (item.id === 'healing_pill') {
      player.value.health = Math.min((player.value.health || 100) + 100, 100)
    } else if (item.id === 'exp_pill') {
      player.value.exp = (player.value.exp || 0) + 500
    }
    
    // Remove from inventory
    player.value.inventory = player.value.inventory.filter(invItem => invItem.id !== item.id)
    
    console.log(`Used ${item.name}`)
  }
}
</script>

<style scoped>
.shop-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  padding: 2rem;
}

.shop-header {
  text-align: center;
  margin-bottom: 2rem;
}

.shop-title {
  font-size: 2.5rem;
  font-weight: bold;
  background: linear-gradient(45deg, #f59e0b, #d97706);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
}

.shop-subtitle {
  font-size: 1.1rem;
  color: #9ca3af;
  margin-bottom: 1rem;
}

.player-gold {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.3);
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight: bold;
}

.gold-icon {
  font-size: 1.2rem;
}

.shop-tabs {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-btn:hover {
  background: rgba(0, 0, 0, 0.5);
  transform: translateY(-2px);
}

.tab-btn.active {
  background: linear-gradient(45deg, #f59e0b, #d97706);
  border-color: #f59e0b;
}

.tab-icon {
  font-size: 1.2rem;
}

.shop-content {
  max-width: 1200px;
  margin: 0 auto;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.item-card {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.item-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.item-card.owned {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.1);
}

.item-image {
  position: relative;
  text-align: center;
  margin-bottom: 1rem;
}

.item-icon {
  font-size: 3rem;
}

.owned-badge {
  position: absolute;
  top: -0.5rem;
  right: -0.5rem;
  background: #10b981;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.8rem;
  font-weight: bold;
}

.item-name {
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.item-description {
  font-size: 0.9rem;
  color: #9ca3af;
  margin-bottom: 1rem;
}

.item-stats {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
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

.item-price {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: bold;
  color: #fbbf24;
  margin-bottom: 1rem;
}

.item-actions {
  text-align: center;
}

.buy-btn, .use-btn {
  width: 100%;
  padding: 0.75rem;
  border: none;
  border-radius: 0.5rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.buy-btn {
  background: linear-gradient(45deg, #10b981, #059669);
  color: white;
}

.buy-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
}

.buy-btn:disabled {
  background: #6b7280;
  cursor: not-allowed;
}

.use-btn {
  background: linear-gradient(45deg, #3b82f6, #1d4ed8);
  color: white;
}

.use-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(59, 130, 246, 0.3);
}

.item-details {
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

.close-btn {
  background: #ef4444;
  color: white;
  border: none;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.2rem;
}

.details-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
}

.item-preview {
  text-align: center;
}

.preview-icon {
  font-size: 5rem;
}

.details-content h3 {
  font-size: 1.2rem;
  color: #fbbf24;
  margin-bottom: 1rem;
}

.effects-list, .requirements-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.effect-item, .requirement-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 0.25rem;
  margin-bottom: 0.5rem;
}

.effect-icon, .req-icon {
  font-size: 1.2rem;
}

@media (max-width: 768px) {
  .details-content {
    grid-template-columns: 1fr;
  }
  
  .items-grid {
    grid-template-columns: 1fr;
  }
  
  .shop-tabs {
    flex-direction: column;
    align-items: center;
  }
}
</style>
