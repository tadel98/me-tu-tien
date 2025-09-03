<template>
  <div class="simple-test">
    <h1>🧪 Simple Test Component</h1>
    <p>This is a simple test component to verify view switching works.</p>
    <p>Current time: {{ currentTime }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const currentTime = ref(new Date().toLocaleTimeString())
let interval

onMounted(() => {
  console.log('SimpleTest component mounted!')
  interval = setInterval(() => {
    currentTime.value = new Date().toLocaleTimeString()
  }, 1000)
})

onUnmounted(() => {
  console.log('SimpleTest component unmounted!')
  if (interval) {
    clearInterval(interval)
  }
})
</script>

<style scoped>
.simple-test {
  padding: 2rem;
  text-align: center;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  margin: 2rem;
}

.simple-test h1 {
  color: #ffc27a;
  margin-bottom: 1rem;
}

.simple-test p {
  color: #ccc;
  margin: 0.5rem 0;
}
</style>
