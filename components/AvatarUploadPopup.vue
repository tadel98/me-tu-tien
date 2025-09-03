<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" @click="closePopup">
    <div class="bg-gray-900 rounded-lg p-6 max-w-md w-full mx-4 border border-gray-700" @click.stop>
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-xl font-semibold text-yellow-300">🖼️ Thay Đổi Ảnh Đại Diện</h3>
        <button @click="closePopup" class="text-gray-400 hover:text-white text-2xl">&times;</button>
      </div>
      
      <div class="space-y-4">
        <!-- Current Avatar -->
        <div class="text-center">
          <div class="relative inline-block">
            <img 
              :src="currentAvatar" 
              :alt="player?.name || 'Avatar'"
              class="w-24 h-24 rounded-full border-4 border-yellow-400 mx-auto mb-2"
            />
            <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
              <span class="text-black text-sm">📷</span>
            </div>
          </div>
          <p class="text-sm text-gray-300">Ảnh đại diện hiện tại</p>
        </div>

        <!-- Avatar Options -->
        <div>
          <h4 class="text-md font-semibold text-blue-300 mb-3">Chọn Ảnh Đại Diện</h4>
          <div class="grid grid-cols-4 gap-3">
            <div 
              v-for="avatar in avatarOptions" 
              :key="avatar.id"
              @click="selectAvatar(avatar)"
              :class="[
                'relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-200',
                selectedAvatar?.id === avatar.id 
                  ? 'border-yellow-400 scale-105' 
                  : 'border-gray-600 hover:border-gray-400'
              ]"
            >
              <img 
                :src="avatar.url" 
                :alt="avatar.name"
                class="w-full h-16 object-cover"
              />
              <div class="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <span class="text-white text-xs font-semibold">{{ avatar.name }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Upload Custom Avatar -->
        <div>
          <h4 class="text-md font-semibold text-green-300 mb-3">Tải Lên Ảnh Tùy Chỉnh</h4>
          <div class="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center">
            <input 
              ref="fileInput"
              type="file" 
              accept="image/*" 
              @change="handleFileUpload"
              class="hidden"
            />
            <button 
              @click="$refs.fileInput.click()"
              class="w-full py-3 px-4 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 text-white rounded-lg font-semibold transition-all duration-200"
            >
              📁 Chọn File Ảnh
            </button>
            <p class="text-xs text-gray-400 mt-2">Hỗ trợ: JPG, PNG, GIF (tối đa 2MB)</p>
          </div>
        </div>

        <!-- Preview -->
        <div v-if="selectedAvatar" class="text-center">
          <h4 class="text-md font-semibold text-purple-300 mb-2">Xem Trước</h4>
          <img 
            :src="selectedAvatar.url" 
            :alt="selectedAvatar.name"
            class="w-20 h-20 rounded-full border-2 border-purple-400 mx-auto"
          />
          <p class="text-sm text-gray-300 mt-1">{{ selectedAvatar.name }}</p>
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-3 pt-4">
          <button 
            @click="closePopup"
            class="flex-1 py-2 px-4 bg-gray-600 hover:bg-gray-500 text-white rounded-lg font-semibold transition-all duration-200"
          >
            Hủy
          </button>
          <button 
            @click="saveAvatar"
            :disabled="!selectedAvatar"
            :class="[
              'flex-1 py-2 px-4 rounded-lg font-semibold transition-all duration-200',
              selectedAvatar 
                ? 'bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white' 
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
            ]"
          >
            Lưu Thay Đổi
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'save'])

const player = useState('player')
const selectedAvatar = ref(null)

const currentAvatar = computed(() => {
  return player.value?.avatar || 'https://i.pinimg.com/736x/a7/6a/5a/a76a5a3a3a830f3687af369796e6a143.jpg'
})

const avatarOptions = ref([
  {
    id: 'default1',
    name: 'Tu Sĩ Trẻ',
    url: 'https://i.pinimg.com/736x/a7/6a/5a/a76a5a3a3a830f3687af369796e6a143.jpg'
  },
  {
    id: 'default2',
    name: 'Đạo Sĩ',
    url: 'https://i.pinimg.com/564x/8b/8c/8b/8b8c8b8b8b8b8b8b8b8b8b8b8b8b8b8b.jpg'
  },
  {
    id: 'default3',
    name: 'Tiên Nữ',
    url: 'https://i.pinimg.com/564x/9c/9d/9c/9c9d9c9c9c9c9c9c9c9c9c9c9c9c9c9c.jpg'
  },
  {
    id: 'default4',
    name: 'Ma Đạo',
    url: 'https://i.pinimg.com/564x/a1/b2/a1/a1b2a1a1a1a1a1a1a1a1a1a1a1a1a1a1.jpg'
  },
  {
    id: 'default5',
    name: 'Kiếm Tiên',
    url: 'https://i.pinimg.com/564x/b2/c3/b2/b2c3b2b2b2b2b2b2b2b2b2b2b2b2b2b2.jpg'
  },
  {
    id: 'default6',
    name: 'Linh Thú',
    url: 'https://i.pinimg.com/564x/c3/d4/c3/c3d4c3c3c3c3c3c3c3c3c3c3c3c3c3c3.jpg'
  },
  {
    id: 'default7',
    name: 'Thiên Ma',
    url: 'https://i.pinimg.com/564x/d4/e5/d4/d4e5d4d4d4d4d4d4d4d4d4d4d4d4d4d4.jpg'
  },
  {
    id: 'default8',
    name: 'Thánh Nữ',
    url: 'https://i.pinimg.com/564x/e5/f6/e5/e5f6e5e5e5e5e5e5e5e5e5e5e5e5e5e5.jpg'
  }
])

const selectAvatar = (avatar) => {
  selectedAvatar.value = avatar
}

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (!file) return
  
  // Validate file type
  if (!file.type.startsWith('image/')) {
    alert('Vui lòng chọn file ảnh hợp lệ!')
    return
  }
  
  // Validate file size (2MB max)
  if (file.size > 2 * 1024 * 1024) {
    alert('File ảnh quá lớn! Vui lòng chọn file nhỏ hơn 2MB.')
    return
  }
  
  // Create URL for preview
  const reader = new FileReader()
  reader.onload = (e) => {
    selectedAvatar.value = {
      id: 'custom',
      name: 'Ảnh tùy chỉnh',
      url: e.target.result
    }
  }
  reader.readAsDataURL(file)
}

const saveAvatar = () => {
  if (!selectedAvatar.value) return
  
  // Update player avatar
  if (player.value) {
    player.value.avatar = selectedAvatar.value.url
  }
  
  emit('save', selectedAvatar.value)
  closePopup()
}

const closePopup = () => {
  selectedAvatar.value = null
  emit('close')
}
</script>

<style scoped>
/* Custom scrollbar for avatar grid */
.grid::-webkit-scrollbar {
  width: 4px;
}

.grid::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}

.grid::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 2px;
}

.grid::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

/* Animation for popup */
.fixed {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
