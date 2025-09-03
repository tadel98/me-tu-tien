<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { REALM_LEVELS, REINCARNATION_REALMS, calculateNextLevelExp } from '~/gamedata/realms.js'
import GameHome from '~/components/GameHome.vue'

// Import view system
const { currentView, views } = useGameView()

// Also get currentView from global state for debugging
const globalCurrentView = useState('game.currentView')

// Import player activity tracking
import { usePlayerActivity } from '~/composables/usePlayerActivity'

definePageMeta({
  layout: 'game'
})

const { user, isAuthenticated, updatePlayerData, getPlayerData } = useAuth()

const activePanel = ref('character')

// Initialize player data from authenticated user
const player = useState('player', () => {
  const userData = getPlayerData()
  return userData || {
    name: 'Đạo Hữu Vô Danh',
    level: 1,
    realm: REALM_LEVELS[0].name,
    exp: 0,
    expToNextLevel: REALM_LEVELS[0].exp,
    reincarnationRealm: 0,
    avatar: 'https://i.pinimg.com/736x/a7/6a/5a/a76a5a3a3a830f3687af369796e6a143.jpg',
    inventory: [],
    stats: {
      cultivationBonus: 0.1,
      spiritStoneBonus: 0.05,
      dropBoost: 0.03
    }
  }
})

// Watch for user changes and update player data
watch(user, (newUser) => {
  if (newUser && newUser.playerData) {
    player.value = newUser.playerData
  }
}, { immediate: true })

// Redirect to auth if not authenticated
watch(isAuthenticated, (authenticated) => {
  if (!authenticated) {
    navigateTo('/auth')
  }
}, { immediate: true })

// Initialize player state after auth
onMounted(() => {
  const { initPlayerState } = useAuth()
  const { watchPlayerState } = usePlayerActivity()
  
  nextTick(() => {
    initPlayerState()
    
    // Start watching player state changes
    const playerState = useState('player')
    watchPlayerState(playerState)
  })
  
  // Debug view switching
  console.log('Pages/index.vue mounted')
  console.log('Current view:', currentView.value)
  console.log('Available views:', Object.keys(views))
  
  // Watch for view changes
  watch(currentView, (newView, oldView) => {
    console.log(`View changed from ${oldView} to ${newView}`)
  })
})

const expPercentage = computed(() => {
  if (player.value.expToNextLevel === 0) return 100
  return (player.value.exp / player.value.expToNextLevel) * 100
})

const cultivationRate = computed(() => {
  const baseRate = 10
  return baseRate * (1 + (player.value.stats?.cultivationBonus || 0))
})

let cultivationInterval
onMounted(() => {
  cultivationInterval = setInterval(async () => {
    const currentPlayer = { ...player.value }
    currentPlayer.exp += cultivationRate.value

    if (currentPlayer.exp >= currentPlayer.expToNextLevel) {
      const currentLevelIndex = (currentPlayer.level || 1) - 1
      const nextLevelData = REALM_LEVELS[currentLevelIndex + 1]

      if (nextLevelData) {
        const excessExp = currentPlayer.exp - currentPlayer.expToNextLevel
        currentPlayer.level++
        currentPlayer.exp = excessExp
        currentPlayer.expToNextLevel = nextLevelData.exp
        currentPlayer.realm = nextLevelData.name
        
        // Kiểm tra chuyển sinh (mỗi 50 cấp độ)
        if (currentPlayer.level % 50 === 0 && currentPlayer.reincarnationRealm < 20) {
          currentPlayer.reincarnationRealm++
          const reincarnationInfo = REINCARNATION_REALMS[currentPlayer.reincarnationRealm]
          console.log(`🎉 Chuyển sinh thành công! Đạt cảnh giới: ${reincarnationInfo.title}`)
          console.log(`📖 ${reincarnationInfo.description}`)
        }
          
        console.log(`Đã đạt cảnh giới ${nextLevelData.name}!`)
      } else {
        player.value.exp = player.value.expToNextLevel
        clearInterval(cultivationInterval)
      }
    }

    // Save player data to database every 5 seconds
    if (Math.floor(Date.now() / 1000) % 5 === 0) {
      // Update player state
      const playerState = useState('player')
      playerState.value = currentPlayer

      await updatePlayerData(currentPlayer)
    }
  }, 1000)
})

onUnmounted(() => {
  clearInterval(cultivationInterval)
})
</script>

<template>
  <div class="game-container">
    <!-- Debug info -->
    <div v-if="false" class="debug-info">
      <p>Current View (local): {{ currentView }}</p>
      <p>Current View (global): {{ globalCurrentView }}</p>
      <p>Available Views: {{ Object.keys(views) }}</p>
    </div>
    
    <!-- Use dynamic component for view switching -->
    <div v-if="views[currentView]">
      <component :is="views[currentView]" :key="`${currentView}-${Date.now()}`" />
    </div>
    <div v-else class="error-message">
      <h2>❌ View không tìm thấy: {{ currentView }}</h2>
      <p>Available views: {{ Object.keys(views).join(', ') }}</p>
    </div>
  </div>
</template>

<style scoped>
.game-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
}

.debug-info {
  position: fixed;
  top: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.8);
  padding: 1rem;
  border-radius: 8px;
  font-size: 0.8rem;
  z-index: 1000;
}

.error-message {
  text-align: center;
  padding: 2rem;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid #ef4444;
  border-radius: 12px;
  margin: 2rem;
}

.error-message h2 {
  color: #ef4444;
  margin-bottom: 1rem;
}

.error-message p {
  color: #ccc;
}
</style>
