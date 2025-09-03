<script setup>
import { getGameItem } from '~/gamedata/items.js';
const player = useState('player');

function addRandomItem() {
  const randomItemId = `item_00${Math.ceil(Math.random() * 8)}`;
  const existingItemIndex = player.value.inventory.findIndex(item => item.itemId === randomItemId);
  
  if (existingItemIndex !== -1) {
    // Nếu vật phẩm đã tồn tại, tăng số lượng
    player.value.inventory[existingItemIndex].quantity += 1;
  } else {
    // Nếu vật phẩm chưa tồn tại, thêm mới
    player.value.inventory.push({ itemId: randomItemId, quantity: 1 });
  }
}

function useItem(index) {
  // Xử lý sử dụng vật phẩm ở vị trí index
  if (player.value.inventory[index].quantity > 1) {
    player.value.inventory[index].quantity -= 1;
  } else {
    player.value.inventory.splice(index, 1);
  }
  // Thêm logic hiệu ứng/tác dụng của vật phẩm
}
</script>

<template>
  <div class="bg-black/20 p-4 rounded-lg mt-4">
    <div class="flex justify-between items-center mb-3">
      <h3 class="text-lg font-semibold text-yellow-300">Túi Đồ</h3>
      <UButton @click="addRandomItem" size="xs" icon="i-heroicons-plus" class="flex items-center gap-1">
        Thêm Vật Phẩm
      </UButton>
    </div>
    
    <div v-if="player.value.inventory && player.value.inventory.length > 0" class="grid grid-cols-4 sm:grid-cols-5 gap-3 max-h-64 overflow-y-auto p-1">
      <div 
        v-for="(item, index) in player.value.inventory" 
        :key="index" 
        class="relative group aspect-square bg-gray-800/50 rounded-md p-1 border-2 border-gray-600 flex flex-col items-center justify-center cursor-pointer hover:border-yellow-400 transition-colors"
        @click="useItem(index)"
        :title="getGameItem(item.itemId)?.description || 'Không có mô tả'"
      >
        <!-- Hiển thị hình ảnh vật phẩm nếu có -->
        <div v-if="getGameItem(item.itemId)?.icon" class="text-2xl mb-1">
          {{ getGameItem(item.itemId).icon }}
        </div>
        <span class="text-xs text-white text-center leading-tight px-1">{{ getGameItem(item.itemId)?.name }}</span>
        <span class="absolute bottom-1 right-1 px-1.5 py-0.5 text-xs bg-black/70 rounded-full">
          {{ item.quantity }}
        </span>
        
        <!-- Hiệu ứng hover -->
        <div class="absolute inset-0 bg-yellow-400/10 opacity-0 group-hover:opacity-100 rounded-md transition-opacity"></div>
      </div>
    </div>
    
    <div v-else class="text-center text-gray-500 italic py-6 border border-dashed border-gray-700 rounded-lg">
      <div class="text-2xl mb-2">🎒</div>
      <div>Túi đồ trống rỗng...</div>
      <div class="text-sm mt-1">Nhấn nút "Thêm Vật Phẩm" để thêm vật phẩm ngẫu nhiên</div>
    </div>
  </div>
</template>