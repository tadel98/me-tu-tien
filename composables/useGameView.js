// composables/useGameView.js
import { ref, defineAsyncComponent, readonly } from 'vue'

// Lazy load components
const views = {
  Home: defineAsyncComponent(() => import('~/components/views/Home.vue')),
  Map: defineAsyncComponent(() => import('~/components/views/Map.vue')),
  Shop: defineAsyncComponent(() => import('~/components/views/Shop.vue')),
  Cultivation: defineAsyncComponent(() => import('~/components/views/Cultivation.vue')),
  Character: defineAsyncComponent(() => import('~/components/views/Character.vue')),
  Test: defineAsyncComponent(() => import('~/components/views/TestView.vue')),
  SimpleTest: defineAsyncComponent(() => import('~/components/SimpleTest.vue'))
}

export const useGameView = () => {
  // Use global state for currentView to ensure reactivity across components
  const currentView = useState('game.currentView', () => 'Home')

  const switchView = (viewName) => {
    console.log(`Attempting to switch to view: ${viewName}`)
    console.log(`Available views:`, Object.keys(views))
    console.log(`Current view before switch:`, currentView.value)
    
    if (views[viewName]) {
      const previousView = currentView.value
      currentView.value = viewName
      
      console.log(`✅ Successfully switched from ${previousView} to ${viewName}`)
      console.log(`New currentView.value:`, currentView.value)
    } else {
      console.warn(`❌ View ${viewName} not found in views object`)
    }
  }

  const getCurrentView = () => {
    return currentView.value
  }

  const getAvailableViews = () => {
    return Object.keys(views)
  }

  return {
    currentView,
    views,
    switchView,
    getCurrentView,
    getAvailableViews
  }
}
