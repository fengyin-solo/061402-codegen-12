<template>
  <Teleport to="body">
    <Transition name="notification">
      <div v-if="visible" class="achievement-notification" @click="handleClick">
        <div 
          class="notification-card"
          :style="{
            borderColor: borderColor,
            backgroundColor: bgColor
          }"
        >
          <div class="notification-header">
            <span class="notification-type">
              {{ notificationData?.type === 'milestone' ? '🎉 里程碑达成!' : '🏆 成就解锁!' }}
            </span>
            <span class="close-btn" @click.stop="close">×</span>
          </div>
          
          <div class="notification-body">
            <div class="notification-icon">{{ notificationData?.icon }}</div>
            <div class="notification-info">
              <div class="notification-name" :style="{ color: textColor }">
                {{ notificationData?.name }}
              </div>
              <div class="notification-desc">{{ notificationData?.description }}</div>
              
              <div class="notification-reward" v-if="notificationData?.reward">
                <span class="reward-label">奖励:</span>
                <span 
                  v-for="(value, key) in notificationData.reward" 
                  :key="key" 
                  class="reward-item"
                >
                  {{ getResourceIcon(key) }} +{{ value }}
                </span>
              </div>
              
              <div class="notification-title" v-if="notificationData?.title">
                <span class="title-icon">👑</span>
                解锁称号: <strong>{{ notificationData.title }}</strong>
              </div>
            </div>
          </div>
          
          <div class="notification-footer">
            <span class="hint">点击查看详情</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, watch } from 'vue';
import { useAchievementStore } from '../store';

const emit = defineEmits(['view-detail']);

const achievementStore = useAchievementStore();

const visible = computed(() => achievementStore.showNotification);
const notificationData = computed(() => achievementStore.notificationData);

const borderColor = computed(() => {
  if (notificationData.value?.type === 'milestone') {
    return '#e6a23c';
  }
  return notificationData.value?.rarityConfig?.borderColor || '#409eff';
});

const bgColor = computed(() => {
  if (notificationData.value?.type === 'milestone') {
    return '#fdf6ec';
  }
  return notificationData.value?.rarityConfig?.bgColor || '#ecf5ff';
});

const textColor = computed(() => {
  if (notificationData.value?.type === 'milestone') {
    return '#e6a23c';
  }
  return notificationData.value?.rarityConfig?.color || '#409eff';
});

let closeTimer = null;

const startAutoClose = () => {
  if (closeTimer) clearTimeout(closeTimer);
  closeTimer = setTimeout(() => {
    close();
  }, 5000);
};

const close = () => {
  if (closeTimer) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }
  achievementStore.hideNotification();
};

const handleClick = () => {
  emit('view-detail');
  close();
};

const getResourceIcon = (key) => {
  const iconMap = {
    food: '🍖',
    water: '💧',
    wood: '🪵',
    stone: '⛏️'
  };
  return iconMap[key] || '📦';
};

watch(visible, (newVal) => {
  if (newVal) {
    startAutoClose();
  }
});
</script>

<style scoped>
.achievement-notification {
  position: fixed;
  top: 80px;
  right: 20px;
  z-index: 9999;
}

.notification-card {
  width: 320px;
  border-radius: 12px;
  border: 2px solid;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.notification-card:hover {
  transform: translateX(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
}

.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  background: rgba(0, 0, 0, 0.05);
}

.notification-type {
  font-size: 14px;
  font-weight: bold;
  color: #606266;
}

.close-btn {
  font-size: 20px;
  color: #909399;
  cursor: pointer;
  line-height: 1;
  transition: color 0.2s;
}

.close-btn:hover {
  color: #f56c6c;
}

.notification-body {
  display: flex;
  padding: 18px 14px;
  gap: 14px;
}

.notification-icon {
  font-size: 48px;
  flex-shrink: 0;
  animation: bounce 0.6s ease;
}

@keyframes bounce {
  0%, 100% { transform: scale(1); }
  30% { transform: scale(1.2); }
  50% { transform: scale(0.9); }
  70% { transform: scale(1.1); }
}

.notification-info {
  flex: 1;
  min-width: 0;
}

.notification-name {
  font-size: 17px;
  font-weight: bold;
  margin-bottom: 6px;
}

.notification-desc {
  font-size: 13px;
  color: #606266;
  margin-bottom: 10px;
  line-height: 1.4;
}

.notification-reward {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 13px;
}

.reward-label {
  color: #909399;
}

.reward-item {
  background: rgba(255, 255, 255, 0.7);
  padding: 2px 8px;
  border-radius: 4px;
  color: #606266;
}

.notification-title {
  font-size: 13px;
  color: #e6a23c;
  padding-top: 6px;
  border-top: 1px dashed rgba(0, 0, 0, 0.1);
}

.title-icon {
  margin-right: 4px;
}

.notification-footer {
  padding: 8px 14px;
  text-align: center;
  background: rgba(0, 0, 0, 0.03);
}

.hint {
  font-size: 12px;
  color: #909399;
}

.notification-enter-active,
.notification-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.notification-enter-from {
  opacity: 0;
  transform: translateX(100px);
}

.notification-leave-to {
  opacity: 0;
  transform: translateX(100px);
}
</style>
