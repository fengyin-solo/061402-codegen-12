<template>
  <div class="island-container">
    <div class="island-header">
      <div class="header-left">
        <h1>🏝️ 海岛生存</h1>
        <p>在荒岛上建立你的生存基地</p>
      </div>
      <div class="header-right">
        <div class="player-title" v-if="currentTitle" @click="showAchievementPanel = true">
          <span class="title-icon">👑</span>
          <span class="title-text">{{ currentTitle }}</span>
        </div>
        <el-button 
          type="primary" 
          class="achievement-btn"
          @click="showAchievementPanel = true"
        >
          <span class="btn-icon">🏆</span>
          <span>成就</span>
          <el-badge 
            :value="unseenAchievements" 
            :hidden="unseenAchievements === 0"
            class="achievement-badge"
          />
        </el-button>
      </div>
    </div>
    
    <div class="island-main">
      <!-- 资源与成就概览 -->
      <div class="stats-and-achievements">
        <div class="stats-panel">
          <div class="stat-card">
            <div class="stat-icon">🍖</div>
            <div class="stat-content">
              <div class="stat-number">{{ resources.food }}</div>
              <div class="stat-label">食物</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">💧</div>
            <div class="stat-content">
              <div class="stat-number">{{ resources.water }}</div>
              <div class="stat-label">淡水</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">🪵</div>
            <div class="stat-content">
              <div class="stat-number">{{ resources.wood }}</div>
              <div class="stat-label">木材</div>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">⛏️</div>
            <div class="stat-content">
              <div class="stat-number">{{ resources.stone }}</div>
              <div class="stat-label">石头</div>
            </div>
          </div>
        </div>

        <!-- 成就概览卡片 -->
        <div class="achievement-overview-card" @click="showAchievementPanel = true">
          <div class="overview-header">
            <span class="overview-title">🎯 当前里程碑</span>
            <span class="overview-link">查看详情 →</span>
          </div>
          <div class="current-milestone" v-if="currentMilestone">
            <div class="milestone-icon">{{ currentMilestone.icon }}</div>
            <div class="milestone-info">
              <div class="milestone-name">第{{ currentMilestone.stage }}阶段 · {{ currentMilestone.name }}</div>
              <div class="milestone-desc">{{ currentMilestone.description }}</div>
              <div class="milestone-progress-bar">
                <div class="progress-fill" :style="{ width: milestoneCompletion + '%' }"></div>
              </div>
              <div class="milestone-progress-text">{{ milestoneCompletion }}% 完成</div>
            </div>
          </div>
          <div class="achievement-stats-row">
            <div class="mini-stat">
              <span class="mini-icon">🏆</span>
              <span class="mini-text">{{ achievementProgress.unlocked }}/{{ achievementProgress.total }} 成就</span>
            </div>
            <div class="mini-stat">
              <span class="mini-icon">👑</span>
              <span class="mini-text">{{ unlockedTitlesCount }} 称号</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="actions-panel">
        <h3>📋 可执行操作</h3>
        
        <div class="action-grid">
          <div class="action-card" @click="gatherFood">
            <div class="action-icon">🍓</div>
            <div class="action-title">采集食物</div>
            <div class="action-desc">在岛上寻找可食用的果实和动物</div>
            <div class="action-time">耗时: 30秒</div>
          </div>
          
          <div class="action-card" @click="collectWater">
            <div class="action-icon">💧</div>
            <div class="action-title">收集淡水</div>
            <div class="action-desc">收集雨水或净化海水</div>
            <div class="action-time">耗时: 1分钟</div>
          </div>
          
          <div class="action-card" @click="chopWood">
            <div class="action-icon">🪓</div>
            <div class="action-title">砍伐木材</div>
            <div class="action-desc">砍伐树木获取木材资源</div>
            <div class="action-time">耗时: 2分钟</div>
          </div>
          
          <div class="action-card" @click="mineStone">
            <div class="action-icon">⛏️</div>
            <div class="action-title">挖掘石头</div>
            <div class="action-desc">在岛上挖掘石头资源</div>
            <div class="action-time">耗时: 3分钟</div>
          </div>
          
          <div class="action-card" @click="buildShelter">
            <div class="action-icon">🏠</div>
            <div class="action-title">建造庇护所</div>
            <div class="action-desc">建造一个安全的住所</div>
            <div class="action-cost">需要: 50木材, 30石头</div>
          </div>
          
          <div class="action-card" @click="craftTools">
            <div class="action-icon">🔨</div>
            <div class="action-title">制作工具</div>
            <div class="action-desc">制作更高效的生存工具</div>
            <div class="action-cost">需要: 20木材, 10石头</div>
          </div>
        </div>
      </div>
      
      <div class="map-panel">
        <h3>🗺️ 海岛地图</h3>
        <div class="map-container">
          <div class="map-grid">
            <div v-for="(cell, index) in mapGrid" :key="index" 
                 :class="'map-cell ' + cell.type + (cell.explored ? ' explored' : '')"
                 @click="exploreCell(index)">
              {{ cell.icon }}
            </div>
          </div>
          <div class="map-legend">
            <div class="legend-item">
              <span class="legend-icon">🌳</span>
              <span>森林</span>
            </div>
            <div class="legend-item">
              <span class="legend-icon">🏔️</span>
              <span>山地</span>
            </div>
            <div class="legend-item">
              <span class="legend-icon">🌊</span>
              <span>海洋</span>
            </div>
            <div class="legend-item">
              <span class="legend-icon">🏠</span>
              <span>营地</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="message-log">
      <h3>📜 生存日志</h3>
      <div class="log-list" ref="logListRef">
        <div 
          v-for="(msg, index) in messageLog" 
          :key="index" 
          class="log-item"
          :class="'log-' + msg.type"
        >
          <span class="log-time">{{ msg.time }}</span>
          <span class="log-type-icon" v-if="msg.type">{{ getLogTypeIcon(msg.type) }}</span>
          <span class="log-content">{{ msg.content }}</span>
        </div>
      </div>
    </div>

    <!-- 成就面板弹窗 -->
    <AchievementPanel v-model="showAchievementPanel" />
    
    <!-- 成就通知 -->
    <AchievementNotification @view-detail="showAchievementPanel = true" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useAchievementStore } from '../store';
import AchievementPanel from '../components/AchievementPanel.vue';
import AchievementNotification from '../components/AchievementNotification.vue';

const achievementStore = useAchievementStore();

const resources = ref({
  food: 100,
  water: 100,
  wood: 100,
  stone: 100
});

const messageLog = ref([
  { time: '00:00', content: '你来到了一个荒岛，开始你的生存之旅吧！', type: 'system' }
]);

const mapGrid = ref([
  { type: 'forest', icon: '🌳', explored: true },
  { type: 'forest', icon: '🌳', explored: true },
  { type: 'mountain', icon: '🏔️', explored: false },
  { type: 'ocean', icon: '🌊', explored: false },
  { type: 'camp', icon: '🏠', explored: true },
  { type: 'forest', icon: '🌳', explored: false },
  { type: 'ocean', icon: '🌊', explored: false },
  { type: 'mountain', icon: '🏔️', explored: false },
  { type: 'forest', icon: '🌳', explored: false }
]);

const showAchievementPanel = ref(false);
const logListRef = ref(null);
const wasLowResource = ref(false);
const gameStartTime = ref(Date.now());

const achievementProgress = computed(() => achievementStore.getAchievementProgress);
const currentMilestone = computed(() => achievementStore.getCurrentMilestone);
const currentTitle = computed(() => achievementStore.currentTitle);
const unlockedTitlesCount = computed(() => achievementStore.unlockedTitles.length);
const unseenAchievements = computed(() => 0);

const milestoneCompletion = computed(() => {
  if (!currentMilestone.value) return 0;
  return achievementStore.getMilestoneCompletion(currentMilestone.value.id);
});

const scrollLogToBottom = () => {
  nextTick(() => {
    if (logListRef.value) {
      logListRef.value.scrollTop = logListRef.value.scrollHeight;
    }
  });
};

const getLogTypeIcon = (type) => {
  const iconMap = {
    achievement: '🏆',
    milestone: '🎯',
    reward: '🎁',
    system: '📢',
    explore: '🔍',
    build: '🏗️',
    craft: '🔧',
    gather: '📦',
    danger: '⚠️'
  };
  return iconMap[type] || '';
};

const addMessage = (content, type = 'system') => {
  const now = new Date();
  const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  messageLog.value.push({ time, content, type });
  if (messageLog.value.length > 50) {
    messageLog.value.shift();
  }
  scrollLogToBottom();
};

const giveReward = (reward) => {
  if (!reward) return;
  const rewardTexts = [];
  const resourceMap = {
    food: '食物',
    water: '淡水',
    wood: '木材',
    stone: '石头'
  };
  for (const [key, value] of Object.entries(reward)) {
    resources.value[key] += value;
    rewardTexts.push(`${value}${resourceMap[key] || key}`);
  }
  if (rewardTexts.length > 0) {
    addMessage(`获得奖励: ${rewardTexts.join('、')}`, 'reward');
  }
};

const performAction = (name, cost, gain, time, actionType = 'gather') => {
  for (const [resource, amount] of Object.entries(cost)) {
    if (resources.value[resource] < amount) {
      ElMessage.error(`资源不足，无法${name}`);
      return false;
    }
  }
  
  for (const [resource, amount] of Object.entries(cost)) {
    resources.value[resource] -= amount;
  }
  
  addMessage(`开始${name}...`, actionType);
  
  setTimeout(() => {
    for (const [resource, amount] of Object.entries(gain)) {
      resources.value[resource] += amount;
    }
    addMessage(`${name}完成！获得了${Object.entries(gain).map(([k, v]) => `${v}${k}`).join('、')}`, actionType);
    ElMessage.success(`${name}完成！`);
    
    if (actionType === 'gather') {
      achievementStore.incrementStat('totalGather', 1);
    }
    
    checkLowResourceRecovery();
  }, time);
  
  return true;
};

const gatherFood = () => {
  performAction('采集食物', {}, { food: 20 }, 3000, 'gather');
};

const collectWater = () => {
  performAction('收集淡水', {}, { water: 30 }, 6000, 'gather');
};

const chopWood = () => {
  performAction('砍伐木材', {}, { wood: 15 }, 12000, 'gather');
};

const mineStone = () => {
  performAction('挖掘石头', {}, { stone: 10 }, 18000, 'gather');
};

const buildShelter = () => {
  if (performAction('建造庇护所', { wood: 50, stone: 30 }, {}, 5000, 'build')) {
    achievementStore.incrementStat('buildCount', 1);
    achievementStore.incrementStat('buildShelter', 1);
    addMessage('庇护所建造完成！你现在有了一个安全的住所。', 'build');
  }
};

const craftTools = () => {
  if (performAction('制作工具', { wood: 20, stone: 10 }, {}, 4000, 'craft')) {
    achievementStore.incrementStat('craftCount', 1);
    addMessage('工具制作完成！你的工作效率提高了。', 'craft');
  }
};

const exploreCell = (index) => {
  const cell = mapGrid.value[index];
  if (cell.explored) {
    ElMessage.info('这个区域已经探索过了');
    return;
  }
  
  ElMessageBox.confirm(
    `确定要探索这个区域吗？可能会遇到危险或发现资源。`,
    '探索未知区域',
    {
      confirmButtonText: '开始探索',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    addMessage(`开始探索${cell.icon}区域...`, 'explore');
    
    setTimeout(() => {
      cell.explored = true;
      achievementStore.incrementStat('exploreCount', 1);
      
      const random = Math.random();
      if (random < 0.3) {
        const foodGain = Math.floor(Math.random() * 20) + 10;
        resources.value.food += foodGain;
        addMessage(`探索发现了食物！获得${foodGain}食物`, 'explore');
        ElMessage.success(`探索发现了食物！获得${foodGain}食物`);
        if (foodGain > 25) {
          achievementStore.incrementStat('luckyFind', 1);
        }
      } else if (random < 0.6) {
        const woodGain = Math.floor(Math.random() * 15) + 5;
        resources.value.wood += woodGain;
        addMessage(`探索发现了木材！获得${woodGain}木材`, 'explore');
        ElMessage.success(`探索发现了木材！获得${woodGain}木材`);
        if (woodGain > 18) {
          achievementStore.incrementStat('luckyFind', 1);
        }
      } else if (random < 0.8) {
        const stoneGain = Math.floor(Math.random() * 10) + 5;
        resources.value.stone += stoneGain;
        addMessage(`探索发现了石头！获得${stoneGain}石头`, 'explore');
        ElMessage.success(`探索发现了石头！获得${stoneGain}石头`);
        if (stoneGain > 13) {
          achievementStore.incrementStat('luckyFind', 1);
        }
      } else {
        resources.value.food -= 10;
        resources.value.water -= 10;
        addMessage(`探索遇到了危险！损失了10食物和10水`, 'danger');
        ElMessage.warning(`探索遇到了危险！损失了10食物和10水`);
      }
      
      checkLowResourceRecovery();
    }, 2000);
  }).catch(() => {
    addMessage('取消了探索', 'system');
  });
};

const checkLowResourceRecovery = () => {
  const isLow = resources.value.food <= 20 || resources.value.water <= 20;
  
  if (wasLowResource.value && !isLow) {
    achievementStore.incrementStat('closeCall', 1);
    addMessage('好险！差点就撑不住了，还好恢复过来了。', 'system');
  }
  
  wasLowResource.value = isLow;
};

let survivalTimer = null;

const startSurvivalTimer = () => {
  survivalTimer = setInterval(() => {
    const elapsedMinutes = Math.floor((Date.now() - gameStartTime.value) / 60000);
    achievementStore.setStat('surviveMinutes', elapsedMinutes);
  }, 10000);
};

watch(() => achievementStore.showNotification, (newVal) => {
  if (newVal && achievementStore.notificationData) {
    const data = achievementStore.notificationData;
    if (data.type === 'achievement') {
      addMessage(`成就解锁: ${data.name} - ${data.description}`, 'achievement');
      if (data.reward) {
        giveReward(data.reward);
      }
      if (data.title) {
        addMessage(`获得新称号: ${data.title}`, 'achievement');
      }
    } else if (data.type === 'milestone') {
      addMessage(`里程碑达成: 第${data.stage}阶段 - ${data.name}`, 'milestone');
      if (data.reward) {
        giveReward(data.reward);
      }
    }
  }
});

onMounted(() => {
  addMessage('欢迎来到海岛生存游戏！', 'system');
  gameStartTime.value = Date.now();
  startSurvivalTimer();
  
  setInterval(() => {
    resources.value.food -= 5;
    resources.value.water -= 5;
    
    if (resources.value.food < 0) resources.value.food = 0;
    if (resources.value.water < 0) resources.value.water = 0;
    
    checkLowResourceRecovery();
    
    if (resources.value.food <= 0 || resources.value.water <= 0) {
      ElMessageBox.alert(
        '你的食物或水耗尽了，游戏结束！',
        '游戏结束',
        {
          confirmButtonText: '重新开始',
          type: 'error'
        }
      ).then(() => {
        resources.value.food = 100;
        resources.value.water = 100;
        resources.value.wood = 100;
        resources.value.stone = 100;
        gameStartTime.value = Date.now();
        achievementStore.resetAchievements();
        wasLowResource.value = false;
        messageLog.value = [
          { time: new Date().toLocaleTimeString().slice(0, 5), content: '重新开始游戏！', type: 'system' }
        ];
        addMessage('欢迎来到海岛生存游戏！', 'system');
      });
    }
  }, 60000);
});
</script>

<style scoped>
.island-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.island-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 20px;
}

.header-left h1 {
  font-size: 48px;
  margin: 0 0 10px 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.header-left p {
  font-size: 18px;
  margin: 0;
  opacity: 0.9;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
}

.player-title {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.2);
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.player-title:hover {
  background: rgba(255, 255, 255, 0.3);
}

.title-icon {
  font-size: 18px;
}

.title-text {
  font-size: 14px;
  font-weight: bold;
}

.achievement-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  border-radius: 8px;
}

.achievement-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  color: white;
  border-color: rgba(255, 255, 255, 0.4);
}

.btn-icon {
  font-size: 16px;
}

.achievement-badge {
  margin-left: 4px;
}

.island-main {
  max-width: 1200px;
  margin: 0 auto;
}

.stats-and-achievements {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
}

.stats-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 15px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 18px;
  display: flex;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  font-size: 40px;
  margin-right: 14px;
}

.stat-content {
  flex: 1;
}

.stat-number {
  font-size: 26px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 13px;
  color: #666;
}

.achievement-overview-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
}

.achievement-overview-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.overview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.overview-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.overview-link {
  font-size: 13px;
  color: #667eea;
}

.current-milestone {
  display: flex;
  gap: 14px;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  color: white;
  margin-bottom: 16px;
}

.current-milestone .milestone-icon {
  font-size: 36px;
  flex-shrink: 0;
}

.current-milestone .milestone-info {
  flex: 1;
  min-width: 0;
}

.current-milestone .milestone-name {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 4px;
}

.current-milestone .milestone-desc {
  font-size: 12px;
  opacity: 0.9;
  margin-bottom: 8px;
}

.milestone-progress-bar {
  height: 6px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 4px;
}

.progress-fill {
  height: 100%;
  background: #ffd700;
  border-radius: 3px;
  transition: width 0.3s ease;
}

.milestone-progress-text {
  font-size: 11px;
  opacity: 0.9;
}

.achievement-stats-row {
  display: flex;
  justify-content: space-around;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}

.mini-stat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #666;
}

.mini-icon {
  font-size: 16px;
}

.mini-text {
  font-weight: 500;
}

.actions-panel {
  background: white;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.actions-panel h3 {
  margin: 0 0 20px 0;
  font-size: 24px;
  color: #333;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 18px;
}

.action-card {
  background: #f8f9fa;
  border-radius: 10px;
  padding: 18px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.action-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  border-color: #667eea;
}

.action-icon {
  font-size: 42px;
  margin-bottom: 10px;
}

.action-title {
  font-size: 17px;
  font-weight: bold;
  color: #333;
  margin-bottom: 6px;
}

.action-desc {
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
}

.action-time,
.action-cost {
  font-size: 12px;
  color: #999;
}

.map-panel {
  background: white;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.map-panel h3 {
  margin: 0 0 20px 0;
  font-size: 24px;
  color: #333;
}

.map-container {
  text-align: center;
}

.map-grid {
  display: grid;
  grid-template-columns: repeat(3, 100px);
  gap: 10px;
  justify-content: center;
  margin-bottom: 30px;
}

.map-cell {
  width: 100px;
  height: 100px;
  background: #f0f0f0;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid #ddd;
}

.map-cell:hover {
  transform: scale(1.05);
  border-color: #667eea;
}

.map-cell.explored {
  background: #e8f4fa;
  border-color: #409eff;
}

.map-legend {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.legend-icon {
  font-size: 24px;
}

.message-log {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.message-log h3 {
  margin: 0 0 20px 0;
  font-size: 24px;
  color: #333;
}

.log-list {
  max-height: 350px;
  overflow-y: auto;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 12px;
  background: #fafafa;
}

.log-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 8px;
  padding: 8px 10px;
  background: white;
  border-radius: 6px;
  border-left: 3px solid #dcdfe6;
  font-size: 13px;
}

.log-item:last-child {
  margin-bottom: 0;
}

.log-time {
  font-weight: bold;
  color: #409eff;
  margin-right: 10px;
  min-width: 55px;
  flex-shrink: 0;
}

.log-type-icon {
  margin-right: 8px;
  flex-shrink: 0;
}

.log-content {
  flex: 1;
  color: #606266;
  line-height: 1.5;
}

.log-achievement {
  border-left-color: #e6a23c;
  background: #fdf6ec;
}

.log-achievement .log-content {
  color: #b88230;
  font-weight: 500;
}

.log-milestone {
  border-left-color: #67c23a;
  background: #f0f9eb;
}

.log-milestone .log-content {
  color: #529b2e;
  font-weight: 500;
}

.log-reward {
  border-left-color: #67c23a;
  background: #f0f9eb;
}

.log-danger {
  border-left-color: #f56c6c;
  background: #fef0f0;
}

.log-danger .log-content {
  color: #dd6161;
}

.log-explore {
  border-left-color: #909399;
}

.log-build {
  border-left-color: #8e44ad;
}

.log-craft {
  border-left-color: #e6a23c;
}

@media (max-width: 900px) {
  .stats-and-achievements {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .island-header {
    flex-direction: column;
    text-align: center;
  }
  
  .header-left h1 {
    font-size: 32px;
  }
  
  .stats-panel {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .action-grid {
    grid-template-columns: 1fr;
  }
  
  .map-grid {
    grid-template-columns: repeat(3, 80px);
  }
  
  .map-cell {
    width: 80px;
    height: 80px;
    font-size: 32px;
  }
}
</style>
