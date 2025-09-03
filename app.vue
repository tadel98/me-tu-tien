<script setup>
// Initialize auth state on app start
const { initAuth } = useAuth()

onMounted(() => {
  initAuth()
})
</script>

<template>
  <div>
    <NuxtLayout>
      <!-- Use NuxtPage for proper routing -->
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>