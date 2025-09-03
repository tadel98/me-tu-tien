<script setup>
import { ref, watch } from 'vue'

definePageMeta({
  layout: 'auth'
})

const { login, register, isAuthenticated } = useAuth()

const activeTab = ref('login')
const email = ref('')
const password = ref('')
const username = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')
const successMessage = ref('')
const isLoading = ref(false)

const quotes = [
    "Thiên địa bất nhân, vạn vật vi sô cẩu...",
    "Tu hành chi lộ, đầy gian nan hiểm trở...",
    "Mỗi lần nhập định, là một lần thân tâm giao hòa cùng thiên đạo."
]
const randomQuote = ref("")

// Set random quote on client side only
onMounted(() => {
  randomQuote.value = quotes[Math.floor(Math.random() * quotes.length)]
})

async function handleSubmit() {
  isLoading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    if (activeTab.value === 'login') {
      const result = await login(email.value, password.value)
      if (result.success) {
        successMessage.value = 'Đăng nhập thành công!'
        setTimeout(() => {
          navigateTo('/')
        }, 1000)
      } else {
        errorMessage.value = result.error
      }
    } else {
      const result = await register(username.value, email.value, password.value, confirmPassword.value)
      if (result.success) {
        successMessage.value = 'Đăng ký thành công! Chuyển đến game...'
        setTimeout(() => {
          navigateTo('/')
        }, 1500)
      } else {
        errorMessage.value = result.error
      }
    }
  } catch (error) {
    errorMessage.value = 'Có lỗi xảy ra, vui lòng thử lại.'
  } finally {
    isLoading.value = false
  }
}

// Redirect if already authenticated
watch(isAuthenticated, (authenticated) => {
  if (authenticated) {
    navigateTo('/')
  }
}, { immediate: true })
</script>

<template>
  <div class="auth-container">
    <div class="auth-background"></div>
    <div class="auth-form-wrapper">
      <div class="auth-tabs">
        <button
          :class="['dao-tab', { active: activeTab === 'login' }]"
          @click="activeTab = 'login'"
        >
          Đăng Nhập
        </button>
        <button
          :class="['dao-tab', { active: activeTab === 'register' }]"
          @click="activeTab = 'register'"
        >
          Đăng Ký
        </button>
      </div>

      <p class="auth-quote">{{ randomQuote }}</p>

      <form class="space-y-5" @submit.prevent="handleSubmit">
        <!-- Username field for register -->
        <div v-if="activeTab === 'register'">
          <label class="block text-sm mb-2 text-gray-300 font-semibold">
            Tên Đạo Đồ (Username)
          </label>
          <input
            v-model="username"
            required
            class="dao-input"
            type="text"
            placeholder="3-20 ký tự, chỉ chữ cái, số và _"
          />
        </div>

        <div>
          <label class="block text-sm mb-2 text-gray-300 font-semibold">
            Danh Hiệu Đạo Đồ (Email)
          </label>
          <input
            v-model="email"
            required
            class="dao-input"
            type="email"
            placeholder="Nhập danh hiệu đạo đồ"
          />
        </div>
        <div>
          <label class="block text-sm mb-2 text-gray-300 font-semibold">
            Huyền Pháp Bảo Hộ (Mật Khẩu)
          </label>
          <input
            v-model="password"
            required
            class="dao-input"
            type="password"
            placeholder="Ít nhất 6 ký tự"
          />
        </div>

        <!-- Confirm password for register -->
        <div v-if="activeTab === 'register'">
          <label class="block text-sm mb-2 text-gray-300 font-semibold">
            Xác Nhận Huyền Pháp
          </label>
          <input
            v-model="confirmPassword"
            required
            class="dao-input"
            type="password"
            placeholder="Nhập lại huyền pháp bảo hộ"
          />
        </div>

        <p v-if="successMessage" class="text-green-400 text-xs text-center">
          {{ successMessage }}
        </p>
        <p v-if="errorMessage" class="text-red-400 text-xs text-center">
          {{ errorMessage }}
        </p>

        <button type="submit" class="dao-submit-btn" :disabled="isLoading">
          {{ isLoading ? 'Đang xử lý...' : (activeTab === 'login' ? 'Nhập Định Tu Hành' : 'Khai Tông Lập Danh') }}
        </button>
      </form>
    </div>
  </div>
</template>

<style>
.auth-container {
  min-height: 100vh;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  overflow: hidden;
  position: relative;
}
.auth-background {
  position: absolute;
  inset: 0;
  /* Cần có ảnh này trong thư mục /public/background */
  background-image: url('/background/auth.png');
  background-size: cover;
  background-position: center;
  opacity: 0.1;
  z-index: 0;
}
.auth-form-wrapper {
  width: 100%;
  max-width: 28rem;
  padding: 2rem;
  border-radius: 0.5rem;
  position: relative;
  z-index: 10;
  background-color: rgba(24, 24, 24, 0.7);
  backdrop-filter: blur(4px);
}
.auth-tabs {
  display: flex;
  justify-content: center;
  gap: 1rem;
}
.auth-quote {
  text-align: center;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-style: italic;
  color: #fcd34d; /* amber-300 */
  margin: 1rem 0;
}
.dao-input {
  background-color: #1a1a1a;
  border-radius: 6px;
  color: white;
  padding: 0.75rem;
  width: 100%;
  border: 1px solid #4a5568;
}
.dao-input:focus {
  border-color: #a74625;
  box-shadow: 0 0 6px rgba(94, 30, 11, 0.53);
  outline: none;
}
.dao-tab {
  border-bottom: 2px solid transparent;
  color: #d1c7b7;
  cursor: pointer;
  flex: 1;
  font-weight: 700;
  padding: 0.5rem;
  text-align: center;
}
.dao-tab.active {
  border-color: #5e1e0b;
  color: #ffc27a;
}
.dao-submit-btn {
  width: 100%;
  /* Cần có ảnh này trong thư mục /public/decor */
  background-image: url('/decor/ink-brush.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  color: white;
  font-weight: 600;
  letter-spacing: 0.1em;
  border-radius: 0.5rem;
  padding: 0.5rem;
  transition: all 0.3s ease;
}
.dao-submit-btn:hover {
  transform: scale(1.05);
  filter: brightness(1.1);
}
</style>