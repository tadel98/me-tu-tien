<template>
  <div class="game-tabs">
    <div class="flex space-x-1 bg-black/20 p-1 rounded-lg mb-4">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="activePanel = tab.id"
        :class="[
          'flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200',
          activePanel === tab.id
            ? 'bg-yellow-500 text-black shadow-lg'
            : 'text-gray-300 hover:text-white hover:bg-white/10'
        ]"
      >
        <span class="mr-2">{{ tab.icon }}</span>
        {{ tab.label }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  active: {
    type: String,
    default: 'character'
  }
})

const emit = defineEmits(['update:active'])

const activePanel = computed({
  get: () => props.active,
  set: (value) => emit('update:active', value)
})

const tabs = [
  {
    id: 'character',
    label: 'Nhân Vật',
    icon: '👤'
  },
  {
    id: 'inventory',
    label: 'Túi Đồ',
    icon: '🎒'
  },
  {
    id: 'cultivation',
    label: 'Tu Luyện',
    icon: '🧘'
  },
  {
    id: 'map',
    label: 'Bản Đồ',
    icon: '🗺️'
  },
  {
    id: 'boss',
    label: 'Boss',
    icon: '👹'
  }
]
</script>

<style scoped>
.game-tabs {
  margin-bottom: 1rem;
}

button {
  position: relative;
  overflow: hidden;
}

button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

button:hover::before {
  left: 100%;
}
</style>
