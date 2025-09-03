// composables/usePlayerStorage.js
// This composable is now deprecated in favor of database storage
// Kept for backward compatibility

import { watch } from 'vue'

export const usePlayerStorage = (player) => {
  console.warn('usePlayerStorage is deprecated. Player data is now stored in database.')
  
  // Still provide basic localStorage fallback for non-authenticated users
  if (process.client) {
    const savedPlayer = localStorage.getItem('tu-tien-player')
    if (savedPlayer) {
      try {
        const parsedPlayer = JSON.parse(savedPlayer)
        // Merge saved data with current player state
        Object.assign(player.value, parsedPlayer)
      } catch (error) {
        console.error('Error loading player data from localStorage:', error)
      }
    }
  }

  // Watch for changes and save to localStorage as backup
  watch(player, (newPlayer) => {
    if (process.client) {
      try {
        localStorage.setItem('tu-tien-player', JSON.stringify(newPlayer))
      } catch (error) {
        console.error('Error saving player data to localStorage:', error)
      }
    }
  }, { deep: true })

  return player
}
