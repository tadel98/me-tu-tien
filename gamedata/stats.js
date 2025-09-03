// ~/gamedata/stats.js

export const displayCultivationStats = [
  { key: 'cultivationLevel', label: 'Cấp độ tu luyện', class: 'text-blue-300' },
  { key: 'cultivationExp', label: 'Kinh nghiệm tu luyện', class: 'text-green-300' },
  { key: 'spiritualRoot', label: 'Căn cốt', class: 'text-purple-300' }
];

export const displayBaseStats = [
  { key: 'hp', label: 'HP', class: 'text-red-300' },
  { key: 'atk', label: 'Tấn công', class: 'text-orange-300' },
  { key: 'def', label: 'Phòng thủ', class: 'text-yellow-300' },
  { key: 'speed', label: 'Tốc độ', class: 'text-blue-300' }
];

export const displayBattleStats = [
  { key: 'critChance', label: 'Tỷ lệ bạo kích', class: 'text-pink-300' },
  { key: 'critDamage', label: 'Sát thương bạo kích', class: 'text-red-400' },
  { key: 'dodge', label: 'Né tránh', class: 'text-green-400' }
];

export const percentageStat = (key, value) => {
  // These stats should be displayed as percentages
  const percentageKeys = ['critChance', 'critDamage', 'dodge', 'spiritualRoot'];
  return percentageKeys.includes(key) ? `${(value * 100).toFixed(1)}%` : value;
};