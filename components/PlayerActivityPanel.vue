<template>
  <div class="activity-panel">
    <div class="activity-header">
      <h3 class="activity-title">📊 Hoạt Động Người Chơi</h3>
      <div class="activity-controls">
        <button @click="togglePanel" class="toggle-btn">
          {{ isExpanded ? 'Thu gọn' : 'Mở rộng' }}
        </button>
        <button @click="exportData" class="export-btn">
          📥 Xuất dữ liệu
        </button>
        <button @click="clearData" class="clear-btn">
          🗑️ Xóa
        </button>
      </div>
    </div>
    
    <div v-if="isExpanded" class="activity-content">
      <!-- Statistics -->
      <div class="activity-stats">
        <div class="stat-item">
          <span class="stat-label">Tổng hoạt động:</span>
          <span class="stat-value">{{ totalActivities }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Phiên hiện tại:</span>
          <span class="stat-value">{{ sessionActivities }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Lần lưu cuối:</span>
          <span class="stat-value">{{ lastSaveFormatted }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Trạng thái:</span>
          <span class="stat-value" :class="{ 'tracking': isTracking, 'stopped': !isTracking }">
            {{ isTracking ? 'Đang theo dõi' : 'Đã dừng' }}
          </span>
        </div>
      </div>
      
      <!-- Activity Filters -->
      <div class="activity-filters">
        <select v-model="selectedType" class="filter-select">
          <option value="">Tất cả hoạt động</option>
          <option v-for="(label, type) in activityTypeLabels" :key="type" :value="type">
            {{ label }}
          </option>
        </select>
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Tìm kiếm hoạt động..." 
          class="search-input"
        />
      </div>
      
      <!-- Activity List -->
      <div class="activity-list">
        <div 
          v-for="activity in filteredActivities" 
          :key="activity.id"
          class="activity-item"
          :class="`activity-${activity.type}`"
        >
          <div class="activity-icon">
            {{ getActivityIcon(activity.type) }}
          </div>
          <div class="activity-details">
            <div class="activity-type">
              {{ getActivityLabel(activity.type) }}
            </div>
            <div class="activity-data" v-if="activity.data && Object.keys(activity.data).length > 0">
              {{ formatActivityData(activity.data) }}
            </div>
            <div class="activity-time">
              {{ formatTime(activity.timestamp) }}
            </div>
          </div>
        </div>
      </div>
      
      <!-- Load More Button -->
      <div v-if="hasMoreActivities" class="load-more">
        <button @click="loadMoreActivities" class="load-more-btn">
          Tải thêm hoạt động
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePlayerActivity, ACTIVITY_TYPES } from '~/composables/usePlayerActivity'

const { 
  playerActivities, 
  isTracking, 
  lastSaveTime,
  getActivitiesByType,
  getRecentActivities,
  exportActivities,
  clearActivities
} = usePlayerActivity()

const isExpanded = ref(false)
const selectedType = ref('')
const searchQuery = ref('')
const displayedCount = ref(50)

// Activity type labels
const activityTypeLabels = {
  [ACTIVITY_TYPES.LOGIN]: '🔐 Đăng nhập',
  [ACTIVITY_TYPES.LOGOUT]: '🚪 Đăng xuất',
  [ACTIVITY_TYPES.LEVEL_UP]: '⬆️ Lên cấp',
  [ACTIVITY_TYPES.REALM_UPGRADE]: '🌟 Nâng cảnh giới',
  [ACTIVITY_TYPES.ITEM_PURCHASE]: '🛒 Mua vật phẩm',
  [ACTIVITY_TYPES.ITEM_USE]: '💊 Sử dụng vật phẩm',
  [ACTIVITY_TYPES.CULTIVATION]: '🧘 Tu luyện',
  [ACTIVITY_TYPES.MAP_EXPLORATION]: '🗺️ Khám phá bản đồ',
  [ACTIVITY_TYPES.BOSS_BATTLE]: '⚔️ Chiến đấu Boss',
  [ACTIVITY_TYPES.SKILL_UPGRADE]: '⚡ Nâng kỹ năng',
  [ACTIVITY_TYPES.AVATAR_CHANGE]: '👤 Đổi avatar',
  [ACTIVITY_TYPES.GOLD_EARNED]: '💰 Kiếm vàng',
  [ACTIVITY_TYPES.GOLD_SPENT]: '💸 Tiêu vàng',
  [ACTIVITY_TYPES.EXP_GAINED]: '⭐ Nhận kinh nghiệm',
  [ACTIVITY_TYPES.HEALTH_CHANGE]: '❤️ Thay đổi máu',
  [ACTIVITY_TYPES.SPIRIT_CHANGE]: '💙 Thay đổi linh khí',
  [ACTIVITY_TYPES.VIEW_CHANGE]: '🔄 Chuyển màn hình',
  [ACTIVITY_TYPES.SETTINGS_CHANGE]: '⚙️ Thay đổi cài đặt'
}

// Computed properties
const totalActivities = computed(() => playerActivities.value.length)

const sessionActivities = computed(() => {
  const sessionId = sessionStorage.getItem('tu-tien-session-id')
  return playerActivities.value.filter(activity => activity.sessionId === sessionId).length
})

const lastSaveFormatted = computed(() => {
  if (!lastSaveTime.value) return 'Chưa lưu'
  return new Date(lastSaveTime.value).toLocaleString('vi-VN')
})

const filteredActivities = computed(() => {
  let activities = playerActivities.value
  
  // Filter by type
  if (selectedType.value) {
    activities = getActivitiesByType(selectedType.value)
  }
  
  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    activities = activities.filter(activity => {
      const typeLabel = getActivityLabel(activity.type).toLowerCase()
      const dataString = JSON.stringify(activity.data).toLowerCase()
      return typeLabel.includes(query) || dataString.includes(query)
    })
  }
  
  // Sort by timestamp (newest first)
  activities = activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  
  // Limit displayed count
  return activities.slice(0, displayedCount.value)
})

const hasMoreActivities = computed(() => {
  return filteredActivities.value.length < playerActivities.value.length
})

// Methods
const togglePanel = () => {
  isExpanded.value = !isExpanded.value
}

const getActivityIcon = (type) => {
  const icons = {
    [ACTIVITY_TYPES.LOGIN]: '🔐',
    [ACTIVITY_TYPES.LOGOUT]: '🚪',
    [ACTIVITY_TYPES.LEVEL_UP]: '⬆️',
    [ACTIVITY_TYPES.REALM_UPGRADE]: '🌟',
    [ACTIVITY_TYPES.ITEM_PURCHASE]: '🛒',
    [ACTIVITY_TYPES.ITEM_USE]: '💊',
    [ACTIVITY_TYPES.CULTIVATION]: '🧘',
    [ACTIVITY_TYPES.MAP_EXPLORATION]: '🗺️',
    [ACTIVITY_TYPES.BOSS_BATTLE]: '⚔️',
    [ACTIVITY_TYPES.SKILL_UPGRADE]: '⚡',
    [ACTIVITY_TYPES.AVATAR_CHANGE]: '👤',
    [ACTIVITY_TYPES.GOLD_EARNED]: '💰',
    [ACTIVITY_TYPES.GOLD_SPENT]: '💸',
    [ACTIVITY_TYPES.EXP_GAINED]: '⭐',
    [ACTIVITY_TYPES.HEALTH_CHANGE]: '❤️',
    [ACTIVITY_TYPES.SPIRIT_CHANGE]: '💙',
    [ACTIVITY_TYPES.VIEW_CHANGE]: '🔄',
    [ACTIVITY_TYPES.SETTINGS_CHANGE]: '⚙️'
  }
  return icons[type] || '📝'
}

const getActivityLabel = (type) => {
  return activityTypeLabels[type] || type
}

const formatActivityData = (data) => {
  if (!data || Object.keys(data).length === 0) return ''
  
  const formatted = []
  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'object') {
      formatted.push(`${key}: ${JSON.stringify(value)}`)
    } else {
      formatted.push(`${key}: ${value}`)
    }
  }
  return formatted.join(', ')
}

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now - date
  
  if (diff < 60000) { // Less than 1 minute
    return 'Vừa xong'
  } else if (diff < 3600000) { // Less than 1 hour
    return `${Math.floor(diff / 60000)} phút trước`
  } else if (diff < 86400000) { // Less than 1 day
    return `${Math.floor(diff / 3600000)} giờ trước`
  } else {
    return date.toLocaleString('vi-VN')
  }
}

const loadMoreActivities = () => {
  displayedCount.value += 50
}

const exportData = () => {
  const data = exportActivities()
  console.log('📥 Activities exported:', data)
}

const clearData = () => {
  if (confirm('Bạn có chắc muốn xóa tất cả hoạt động?')) {
    clearActivities()
  }
}

onMounted(() => {
  // Auto-expand if there are activities
  if (playerActivities.value.length > 0) {
    isExpanded.value = true
  }
})
</script>

<style scoped>
.activity-panel {
  background: rgba(0, 0, 0, 0.8);
  border: 1px solid #333;
  border-radius: 8px;
  margin: 1rem 0;
  overflow: hidden;
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  border-bottom: 1px solid #333;
}

.activity-title {
  color: #ffc27a;
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0;
}

.activity-controls {
  display: flex;
  gap: 0.5rem;
}

.toggle-btn, .export-btn, .clear-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #444;
  border-radius: 4px;
  background: #2a2a2a;
  color: #fff;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.toggle-btn:hover, .export-btn:hover, .clear-btn:hover {
  background: #3a3a3a;
  border-color: #555;
}

.export-btn {
  background: #2d5a2d;
  border-color: #4a7c4a;
}

.clear-btn {
  background: #5a2d2d;
  border-color: #7c4a4a;
}

.activity-content {
  padding: 1rem;
}

.activity-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-label {
  color: #ccc;
  font-size: 0.9rem;
}

.stat-value {
  color: #ffc27a;
  font-weight: 600;
}

.stat-value.tracking {
  color: #4ade80;
}

.stat-value.stopped {
  color: #f87171;
}

.activity-filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.filter-select, .search-input {
  padding: 0.5rem;
  border: 1px solid #444;
  border-radius: 4px;
  background: #2a2a2a;
  color: #fff;
  font-size: 0.9rem;
}

.filter-select {
  min-width: 200px;
}

.search-input {
  flex: 1;
}

.activity-list {
  max-height: 400px;
  overflow-y: auto;
  border: 1px solid #333;
  border-radius: 6px;
}

.activity-item {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  border-bottom: 1px solid #333;
  transition: background 0.3s ease;
}

.activity-item:hover {
  background: rgba(255, 255, 255, 0.05);
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-icon {
  font-size: 1.2rem;
  margin-right: 1rem;
  min-width: 2rem;
}

.activity-details {
  flex: 1;
}

.activity-type {
  color: #ffc27a;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.activity-data {
  color: #ccc;
  font-size: 0.85rem;
  margin-bottom: 0.25rem;
}

.activity-time {
  color: #888;
  font-size: 0.8rem;
}

.load-more {
  text-align: center;
  margin-top: 1rem;
}

.load-more-btn {
  padding: 0.75rem 1.5rem;
  border: 1px solid #444;
  border-radius: 6px;
  background: #2a2a2a;
  color: #fff;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.load-more-btn:hover {
  background: #3a3a3a;
  border-color: #555;
}

/* Activity type specific styles */
.activity-login { border-left: 3px solid #4ade80; }
.activity-logout { border-left: 3px solid #f87171; }
.activity-level_up { border-left: 3px solid #fbbf24; }
.activity-realm_upgrade { border-left: 3px solid #a78bfa; }
.activity-item_purchase { border-left: 3px solid #60a5fa; }
.activity-item_use { border-left: 3px solid #34d399; }
.activity-cultivation { border-left: 3px solid #f472b6; }
.activity-map_exploration { border-left: 3px solid #fb7185; }
.activity-boss_battle { border-left: 3px solid #f87171; }
.activity-skill_upgrade { border-left: 3px solid #fbbf24; }
.activity-avatar_change { border-left: 3px solid #a78bfa; }
.activity-gold_earned { border-left: 3px solid #fbbf24; }
.activity-gold_spent { border-left: 3px solid #f87171; }
.activity-exp_gained { border-left: 3px solid #60a5fa; }
.activity-health_change { border-left: 3px solid #f87171; }
.activity-spirit_change { border-left: 3px solid #60a5fa; }
.activity-view_change { border-left: 3px solid #34d399; }
.activity-settings_change { border-left: 3px solid #9ca3af; }
</style>
