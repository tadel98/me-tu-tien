<template>
  <div class="skill-panel bg-black/20 p-4 rounded-lg">
    <h3 class="text-lg font-semibold text-yellow-300 mb-3">⚔️ Kỹ Năng Tu Tiên</h3>
    
    <div class="space-y-4">
      <!-- Active Skills -->
      <div class="bg-gray-800/50 p-4 rounded-lg">
        <h4 class="text-md font-semibold text-blue-300 mb-3">Kỹ Năng Chủ Động</h4>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div 
            v-for="skill in activeSkills" 
            :key="skill.id"
            :class="[
              'p-3 rounded-lg border-2 transition-all duration-200 cursor-pointer',
              skill.unlocked 
                ? 'border-green-400 bg-green-400/10 hover:bg-green-400/20' 
                : 'border-gray-600 bg-gray-700/30 cursor-not-allowed'
            ]"
            @click="skill.unlocked ? useSkill(skill) : null"
          >
            <div class="flex items-center justify-between mb-2">
              <div class="flex items-center gap-2">
                <span class="text-2xl">{{ skill.icon }}</span>
                <div>
                  <h5 class="font-semibold text-white">{{ skill.name }}</h5>
                  <p class="text-xs text-gray-300">{{ skill.type }}</p>
                </div>
              </div>
              <div class="text-right">
                <div class="text-sm text-yellow-300">Cấp {{ skill.level }}</div>
                <div class="text-xs text-gray-400">{{ skill.requiredLevel }}+</div>
              </div>
            </div>
            
            <p class="text-sm text-gray-300 mb-2">{{ skill.description }}</p>
            
            <div class="flex justify-between text-xs">
              <span class="text-gray-400">Sát thương: {{ skill.damage }}</span>
              <span class="text-gray-400">Cooldown: {{ skill.cooldown }}s</span>
            </div>
            
            <!-- Skill Cooldown Bar -->
            <div v-if="skill.unlocked && skillCooldowns[skill.id]" class="mt-2">
              <div class="w-full bg-gray-700 rounded-full h-1">
                <div 
                  class="bg-gradient-to-r from-red-500 to-orange-500 h-1 rounded-full transition-all duration-100"
                  :style="{ width: (skillCooldowns[skill.id] / skill.cooldown) * 100 + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Passive Skills -->
      <div class="bg-gray-800/50 p-4 rounded-lg">
        <h4 class="text-md font-semibold text-purple-300 mb-3">Kỹ Năng Bị Động</h4>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div 
            v-for="skill in passiveSkills" 
            :key="skill.id"
            :class="[
              'p-3 rounded-lg border-2 transition-all duration-200',
              skill.unlocked 
                ? 'border-purple-400 bg-purple-400/10' 
                : 'border-gray-600 bg-gray-700/30'
            ]"
          >
            <div class="flex items-center justify-between mb-2">
              <div class="flex items-center gap-2">
                <span class="text-2xl">{{ skill.icon }}</span>
                <div>
                  <h5 class="font-semibold text-white">{{ skill.name }}</h5>
                  <p class="text-xs text-gray-300">{{ skill.type }}</p>
                </div>
              </div>
              <div class="text-right">
                <div class="text-sm text-purple-300">Cấp {{ skill.level }}</div>
                <div class="text-xs text-gray-400">{{ skill.requiredLevel }}+</div>
              </div>
            </div>
            
            <p class="text-sm text-gray-300 mb-2">{{ skill.description }}</p>
            
            <div class="text-xs text-gray-400">
              Hiệu ứng: {{ skill.effect }}
            </div>
          </div>
        </div>
      </div>

      <!-- Skill Points -->
      <div class="bg-gray-800/50 p-4 rounded-lg">
        <div class="flex justify-between items-center">
          <div>
            <h4 class="text-md font-semibold text-yellow-300">Điểm Kỹ Năng</h4>
            <p class="text-sm text-gray-300">Sử dụng để nâng cấp kỹ năng</p>
          </div>
          <div class="text-right">
            <div class="text-2xl font-bold text-yellow-300">{{ skillPoints }}</div>
            <div class="text-xs text-gray-400">điểm có sẵn</div>
          </div>
        </div>
        
        <button 
          v-if="skillPoints > 0"
          @click="showSkillUpgrade = true"
          class="w-full mt-3 py-2 px-4 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white rounded-lg font-semibold transition-all duration-200"
        >
          Nâng Cấp Kỹ Năng
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const player = useState('player')
const skillCooldowns = ref({})
const showSkillUpgrade = ref(false)

const skillPoints = computed(() => {
  if (!player.value || !player.value.level) return 0
  return Math.max(0, player.value.level - 1)
})

const activeSkills = ref([
  {
    id: 'spirit_blast',
    name: 'Linh Khí Phóng',
    type: 'Tấn công',
    icon: '💥',
    description: 'Phóng ra một luồng linh khí mạnh mẽ tấn công kẻ thù',
    level: 1,
    requiredLevel: 1,
    damage: 100,
    cooldown: 5,
    unlocked: true
  },
  {
    id: 'healing_light',
    name: 'Ánh Sáng Hồi Phục',
    type: 'Hồi phục',
    icon: '✨',
    description: 'Hồi phục HP và loại bỏ trạng thái bất lợi',
    level: 1,
    requiredLevel: 3,
    damage: 0,
    cooldown: 10,
    unlocked: computed(() => (player.value?.level || 0) >= 3)
  },
  {
    id: 'spirit_shield',
    name: 'Khiên Linh Khí',
    type: 'Phòng thủ',
    icon: '🛡️',
    description: 'Tạo ra một lá chắn linh khí bảo vệ bản thân',
    level: 1,
    requiredLevel: 5,
    damage: 0,
    cooldown: 15,
    unlocked: computed(() => (player.value?.level || 0) >= 5)
  },
  {
    id: 'thunder_strike',
    name: 'Lôi Đình Trảm',
    type: 'Tấn công',
    icon: '⚡',
    description: 'Gọi sét từ trời tấn công kẻ thù với sức mạnh khủng khiếp',
    level: 1,
    requiredLevel: 8,
    damage: 300,
    cooldown: 20,
    unlocked: computed(() => (player.value?.level || 0) >= 8)
  }
])

const passiveSkills = ref([
  {
    id: 'cultivation_mastery',
    name: 'Tinh Thông Tu Luyện',
    type: 'Bị động',
    icon: '🧘',
    description: 'Tăng tốc độ tu luyện và hấp thụ linh khí',
    level: 1,
    requiredLevel: 2,
    effect: '+20% tốc độ tu luyện',
    unlocked: computed(() => (player.value?.level || 0) >= 2)
  },
  {
    id: 'spirit_affinity',
    name: 'Cảm Ứng Linh Khí',
    type: 'Bị động',
    icon: '🌊',
    description: 'Tăng khả năng cảm ứng và điều khiển linh khí',
    level: 1,
    requiredLevel: 4,
    effect: '+15% sát thương kỹ năng',
    unlocked: computed(() => (player.value?.level || 0) >= 4)
  },
  {
    id: 'meditation_boost',
    name: 'Thiền Định Tăng Cường',
    type: 'Bị động',
    icon: '🕯️',
    description: 'Tăng hiệu quả của thiền định và tu luyện',
    level: 1,
    requiredLevel: 6,
    effect: '+25% EXP từ tu luyện',
    unlocked: computed(() => (player.value?.level || 0) >= 6)
  },
  {
    id: 'spirit_armor',
    name: 'Giáp Linh Khí',
    type: 'Bị động',
    icon: '🔮',
    description: 'Linh khí tự động tạo thành giáp bảo vệ',
    level: 1,
    requiredLevel: 10,
    effect: '+30% phòng thủ',
    unlocked: computed(() => (player.value?.level || 0) >= 10)
  }
])

const useSkill = (skill) => {
  if (skillCooldowns.value[skill.id]) return
  
  console.log(`Sử dụng kỹ năng: ${skill.name}`)
  
  // Start cooldown
  skillCooldowns.value[skill.id] = skill.cooldown
  
  const cooldownInterval = setInterval(() => {
    skillCooldowns.value[skill.id]--
    if (skillCooldowns.value[skill.id] <= 0) {
      clearInterval(cooldownInterval)
      delete skillCooldowns.value[skill.id]
    }
  }, 1000)
}
</script>

<style scoped>
.skill-panel {
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Skill hover effects */
.cursor-pointer:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}
</style>
