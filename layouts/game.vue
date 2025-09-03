<script setup>
const { logout } = useAuth()

const handleLogout = () => {
  logout()
  navigateTo('/auth')
}
</script>

<template>
  <div class="game-layout">
    <!-- Thanh trạng thái chung -->
    <header class="game-header">
      <h1 class="title">🌌 Mê Tu Tiên</h1>
      <nav>
        <NuxtLink to="/">Trang Chủ</NuxtLink>
        <button @click="handleLogout" class="logout-btn">
          Đăng Xuất
        </button>
      </nav>
    </header>

    <!-- Nội dung game -->
    <main class="game-main">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="game-footer">
      <p>⚡ Đạo tâm bất diệt - Game tu tiên thử nghiệm</p>
    </footer>
  </div>
</template>

<style scoped>
.game-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: url('/background/game.png') no-repeat center center;
  background-size: cover;
}
.game-header {
  background: rgba(0,0,0,0.6);
  color: white;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
}
.game-main {
  flex: 1;
  padding: 1rem;
}
.game-footer {
  text-align: center;
  font-size: 0.9rem;
  color: #ddd;
  padding: 0.5rem;
  background: rgba(0,0,0,0.6);
}

.logout-btn {
  background: rgba(239, 68, 68, 0.8);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  cursor: pointer;
  transition: all 0.2s;
}

.logout-btn:hover {
  background: rgba(239, 68, 68, 1);
  transform: translateY(-1px);
}
</style>
