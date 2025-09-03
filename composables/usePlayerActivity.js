import { ref, watch, onMounted, onUnmounted, readonly } from 'vue'

// Global activity tracking state
const playerActivities = ref([])
const isTracking = ref(false)
const lastSaveTime = ref(null)
const autoSaveInterval = ref(null)

// Activity types
export const ACTIVITY_TYPES = {
  LOGIN: 'login',
  LOGOUT: 'logout',
  LEVEL_UP: 'level_up',
  REALM_UPGRADE: 'realm_upgrade',
  ITEM_PURCHASE: 'item_purchase',
  ITEM_USE: 'item_use',
  CULTIVATION: 'cultivation',
  MAP_EXPLORATION: 'map_exploration',
  BOSS_BATTLE: 'boss_battle',
  SKILL_UPGRADE: 'skill_upgrade',
  AVATAR_CHANGE: 'avatar_change',
  GOLD_EARNED: 'gold_earned',
  GOLD_SPENT: 'gold_spent',
  EXP_GAINED: 'exp_gained',
  HEALTH_CHANGE: 'health_change',
  SPIRIT_CHANGE: 'spirit_change',
  VIEW_CHANGE: 'view_change',
  SETTINGS_CHANGE: 'settings_change'
}

// Create activity entry
const createActivity = (type, data = {}) => {
  return {
    id: Date.now() + Math.random(),
    type,
    timestamp: new Date().toISOString(),
    data,
    sessionId: getSessionId()
  }
}

// Get or create session ID
const getSessionId = () => {
  if (process.client) {
    let sessionId = sessionStorage.getItem('tu-tien-session-id')
    if (!sessionId) {
      sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
      sessionStorage.setItem('tu-tien-session-id', sessionId)
    }
    return sessionId
  }
  return 'server-session'
}

// Log activity
const logActivity = (type, data = {}) => {
  const activity = createActivity(type, data)
  playerActivities.value.push(activity)
  
  // Keep only last 1000 activities to prevent memory issues
  if (playerActivities.value.length > 1000) {
    playerActivities.value = playerActivities.value.slice(-1000)
  }
  
  console.log('📝 Activity Logged:', activity)
  
  // Auto-save if enabled
  if (isTracking.value) {
    saveActivitiesToStorage()
  }
  
  return activity
}

// Save activities to localStorage
const saveActivitiesToStorage = () => {
  if (process.client) {
    try {
      const activitiesData = {
        activities: playerActivities.value,
        lastSave: new Date().toISOString(),
        version: '1.0'
      }
      localStorage.setItem('tu-tien-activities', JSON.stringify(activitiesData))
      lastSaveTime.value = new Date()
      console.log('💾 Activities saved to storage')
    } catch (error) {
      console.error('❌ Failed to save activities:', error)
    }
  }
}

// Load activities from localStorage
const loadActivitiesFromStorage = () => {
  if (process.client) {
    try {
      const stored = localStorage.getItem('tu-tien-activities')
      if (stored) {
        const data = JSON.parse(stored)
        if (data.activities && Array.isArray(data.activities)) {
          playerActivities.value = data.activities
          lastSaveTime.value = new Date(data.lastSave)
          console.log('📂 Activities loaded from storage:', data.activities.length)
        }
      }
    } catch (error) {
      console.error('❌ Failed to load activities:', error)
    }
  }
}

// Start auto-save
const startAutoSave = (intervalMs = 30000) => { // 30 seconds default
  if (autoSaveInterval.value) {
    clearInterval(autoSaveInterval.value)
  }
  
  autoSaveInterval.value = setInterval(() => {
    if (isTracking.value) {
      saveActivitiesToStorage()
      logActivity(ACTIVITY_TYPES.SETTINGS_CHANGE, { action: 'auto_save' })
    }
  }, intervalMs)
  
  console.log('🔄 Auto-save started (every', intervalMs / 1000, 'seconds)')
}

// Stop auto-save
const stopAutoSave = () => {
  if (autoSaveInterval.value) {
    clearInterval(autoSaveInterval.value)
    autoSaveInterval.value = null
    console.log('⏹️ Auto-save stopped')
  }
}

// Start tracking
const startTracking = () => {
  isTracking.value = true
  loadActivitiesFromStorage()
  startAutoSave()
  logActivity(ACTIVITY_TYPES.LOGIN, { action: 'tracking_started' })
  console.log('🎯 Player activity tracking started')
}

// Stop tracking
const stopTracking = () => {
  isTracking.value = false
  stopAutoSave()
  saveActivitiesToStorage()
  logActivity(ACTIVITY_TYPES.LOGOUT, { action: 'tracking_stopped' })
  console.log('🛑 Player activity tracking stopped')
}

// Get activities by type
const getActivitiesByType = (type) => {
  return playerActivities.value.filter(activity => activity.type === type)
}

// Get recent activities
const getRecentActivities = (limit = 50) => {
  return playerActivities.value.slice(-limit)
}

// Get activities in time range
const getActivitiesInRange = (startDate, endDate) => {
  return playerActivities.value.filter(activity => {
    const activityDate = new Date(activity.timestamp)
    return activityDate >= startDate && activityDate <= endDate
  })
}

// Clear all activities
const clearActivities = () => {
  playerActivities.value = []
  if (process.client) {
    localStorage.removeItem('tu-tien-activities')
  }
  console.log('🗑️ All activities cleared')
}

// Export activities as JSON
const exportActivities = () => {
  const exportData = {
    activities: playerActivities.value,
    exportDate: new Date().toISOString(),
    totalActivities: playerActivities.value.length,
    sessionId: getSessionId()
  }
  
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  
  if (process.client) {
    const a = document.createElement('a')
    a.href = url
    a.download = `tu-tien-activities-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }
  
  logActivity(ACTIVITY_TYPES.SETTINGS_CHANGE, { action: 'export_activities' })
  return exportData
}

// Watch for player state changes and log activities
const watchPlayerState = (playerState) => {
  if (!playerState) return
  
  let lastPlayerData = { ...playerState.value }
  
  watch(playerState, (newData, oldData) => {
    if (!newData || !oldData) return
    
    // Level up detection
    if (newData.level > oldData.level) {
      logActivity(ACTIVITY_TYPES.LEVEL_UP, {
        oldLevel: oldData.level,
        newLevel: newData.level,
        expGained: newData.exp - oldData.exp
      })
    }
    
    // Realm upgrade detection
    if (newData.realm !== oldData.realm) {
      logActivity(ACTIVITY_TYPES.REALM_UPGRADE, {
        oldRealm: oldData.realm,
        newRealm: newData.realm
      })
    }
    
    // Gold changes
    if (newData.gold !== oldData.gold) {
      const goldChange = newData.gold - oldData.gold
      if (goldChange > 0) {
        logActivity(ACTIVITY_TYPES.GOLD_EARNED, {
          amount: goldChange,
          newTotal: newData.gold
        })
      } else {
        logActivity(ACTIVITY_TYPES.GOLD_SPENT, {
          amount: Math.abs(goldChange),
          newTotal: newData.gold
        })
      }
    }
    
    // Health changes
    if (newData.health !== oldData.health) {
      logActivity(ACTIVITY_TYPES.HEALTH_CHANGE, {
        oldHealth: oldData.health,
        newHealth: newData.health,
        change: newData.health - oldData.health
      })
    }
    
    // Spirit changes
    if (newData.spirit !== oldData.spirit) {
      logActivity(ACTIVITY_TYPES.SPIRIT_CHANGE, {
        oldSpirit: oldData.spirit,
        newSpirit: newData.spirit,
        change: newData.spirit - oldData.spirit
      })
    }
    
    // Exp changes
    if (newData.exp !== oldData.exp) {
      logActivity(ACTIVITY_TYPES.EXP_GAINED, {
        oldExp: oldData.exp,
        newExp: newData.exp,
        expGained: newData.exp - oldData.exp
      })
    }
    
    lastPlayerData = { ...newData }
  }, { deep: true })
}

// Main composable function
export const usePlayerActivity = () => {
  // Initialize on mount
  onMounted(() => {
    startTracking()
  })
  
  // Cleanup on unmount
  onUnmounted(() => {
    stopTracking()
  })
  
  return {
    // State
    playerActivities: readonly(playerActivities),
    isTracking: readonly(isTracking),
    lastSaveTime: readonly(lastSaveTime),
    
    // Activity types
    ACTIVITY_TYPES,
    
    // Core functions
    logActivity,
    startTracking,
    stopTracking,
    
    // Storage functions
    saveActivitiesToStorage,
    loadActivitiesFromStorage,
    
    // Auto-save functions
    startAutoSave,
    stopAutoSave,
    
    // Query functions
    getActivitiesByType,
    getRecentActivities,
    getActivitiesInRange,
    
    // Utility functions
    clearActivities,
    exportActivities,
    watchPlayerState
  }
}
