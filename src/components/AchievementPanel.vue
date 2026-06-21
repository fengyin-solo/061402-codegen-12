<template>
  <el-dialog
    v-model="visible"
    title="🏆 成就与里程碑"
    width="800px"
    :close-on-click-modal="false"
    class="achievement-dialog"
  >
    <el-tabs v-model="activeTab" class="achievement-tabs">
      <el-tab-pane label="概览" name="overview">
        <div class="overview-section">
          <div class="overview-stats">
            <div class="stat-item">
              <div class="stat-icon">🏆</div>
              <div class="stat-info">
                <div class="stat-number">{{ achievementProgress.unlocked }}/{{ achievementProgress.total }}</div>
                <div class="stat-label">成就解锁</div>
              </div>
            </div>
            <div class="stat-item">
              <div class="stat-icon">🎯</div>
              <div class="stat-info">
                <div class="stat-number">{{ milestoneProgress.unlocked }}/{{ milestoneProgress.total }}</div>
                <div class="stat-label">里程碑达成</div>
              </div>
            </div>
            <div class="stat-item">
              <div class="stat-icon">👑</div>
              <div class="stat-info">
                <div class="stat-number">{{ unlockedTitles.length }}</div>
                <div class="stat-label">称号获得</div>
              </div>
            </div>
          </div>

          <div class="progress-section">
            <h4>成就进度</h4>
            <el-progress :percentage="achievementProgress.percentage" :color="progressColor" />
          </div>

          <div class="rarity-section">
            <h4>稀有度分布</h4>
            <div class="rarity-list">
              <div 
                v-for="(config, rarity) in RarityConfig" 
                :key="rarity"
                class="rarity-item"
              >
                <span class="rarity-dot" :style="{ backgroundColor: config.color }"></span>
                <span class="rarity-name">{{ config.name }}</span>
                <span class="rarity-count">{{ rarityCount[rarity] || 0 }}</span>
              </div>
            </div>
          </div>

          <div class="current-milestone" v-if="currentMilestone">
            <h4>当前里程碑</h4>
            <div class="milestone-card current">
              <div class="milestone-icon">{{ currentMilestone.icon }}</div>
              <div class="milestone-info">
                <div class="milestone-name">第{{ currentMilestone.stage }}阶段 · {{ currentMilestone.name }}</div>
                <div class="milestone-desc">{{ currentMilestone.description }}</div>
                <el-progress 
                  :percentage="milestoneCompletion" 
                  :stroke-width="8"
                  :show-text="false"
                  class="milestone-progress"
                />
              </div>
            </div>
          </div>
        </div>
      </el-tab-pane>

      <el-tab-pane label="成就" name="achievements">
        <div class="achievements-section">
          <div v-for="(config, category) in CategoryConfig" :key="category" class="category-section">
            <h4>
              <span class="category-icon">{{ config.icon }}</span>
              {{ config.name }}
            </h4>
            <div class="achievement-grid">
              <div 
                v-for="achievement in getAchievementsByCategory(category)" 
                :key="achievement.id"
                class="achievement-card"
                :class="{ unlocked: achievement.unlocked, locked: !achievement.unlocked }"
                :style="achievement.unlocked ? {
                  borderColor: RarityConfig[achievement.rarity].borderColor,
                  backgroundColor: RarityConfig[achievement.rarity].bgColor
                } : {}"
              >
                <div class="achievement-icon">
                  {{ achievement.unlocked ? achievement.icon : '🔒' }}
                </div>
                <div class="achievement-info">
                  <div class="achievement-name" :style="achievement.unlocked ? { color: RarityConfig[achievement.rarity].color } : {}">
                    {{ achievement.name }}
                  </div>
                  <div class="achievement-desc">{{ achievement.description }}</div>
                  <div class="achievement-rarity" v-if="achievement.unlocked">
                    <el-tag :type="getRarityTagType(achievement.rarity)" size="small">
                      {{ RarityConfig[achievement.rarity].name }}
                    </el-tag>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </el-tab-pane>

      <el-tab-pane label="里程碑" name="milestones">
        <div class="milestones-section">
          <div class="milestone-timeline">
            <div 
              v-for="milestone in milestonesWithStatus" 
              :key="milestone.id"
              class="milestone-timeline-item"
              :class="{ completed: milestone.completed, current: milestone.isCurrent }"
            >
              <div class="timeline-dot">
                {{ milestone.completed ? '✓' : milestone.stage }}
              </div>
              <div class="timeline-content">
                <div class="milestone-header">
                  <span class="milestone-icon">{{ milestone.icon }}</span>
                  <span class="milestone-name">{{ milestone.name }}</span>
                  <el-tag v-if="milestone.completed" type="success" size="small">已达成</el-tag>
                </div>
                <div class="milestone-desc">{{ milestone.description }}</div>
                <div class="milestone-reward" v-if="milestone.reward">
                  <span class="reward-label">奖励:</span>
                  <span v-for="(value, key) in milestone.reward" :key="key" class="reward-item">
                    {{ getResourceName(key) }} +{{ value }}
                  </span>
                </div>
                <div class="milestone-progress-wrapper" v-if="!milestone.completed">
                  <el-progress 
                    :percentage="getMilestoneCompletion(milestone.id)" 
                    :stroke-width="6"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </el-tab-pane>

      <el-tab-pane label="称号" name="titles">
        <div class="titles-section">
          <div class="current-title-section" v-if="currentTitle">
            <h4>当前称号</h4>
            <div class="current-title-display">
              <span class="title-badge">{{ currentTitle }}</span>
            </div>
          </div>
          <div class="titles-grid">
            <div 
              v-for="title in allTitles" 
              :key="title.id"
              class="title-card"
              :class="{ 
                unlocked: isTitleUnlocked(title.name),
                current: currentTitle === title.name 
              }"
              :style="isTitleUnlocked(title.name) ? {
                borderColor: RarityConfig[title.rarity].borderColor,
                backgroundColor: RarityConfig[title.rarity].bgColor
              } : {}"
              @click="selectTitle(title)"
            >
              <div class="title-icon">
                {{ isTitleUnlocked(title.name) ? '👑' : '🔒' }}
              </div>
              <div class="title-name" :style="isTitleUnlocked(title.name) ? { color: RarityConfig[title.rarity].color } : {}">
                {{ title.name }}
              </div>
              <div class="title-rarity">
                {{ RarityConfig[title.rarity].name }}
              </div>
            </div>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </el-dialog>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useAchievementStore } from '../store';
import { 
  achievements, 
  milestones, 
  titles as allTitlesData,
  RarityConfig, 
  CategoryConfig 
} from '../data/achievements';

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:modelValue']);

const achievementStore = useAchievementStore();

const activeTab = ref('overview');

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
});

const achievementProgress = computed(() => achievementStore.getAchievementProgress);
const milestoneProgress = computed(() => achievementStore.getMilestoneProgress);
const unlockedTitles = computed(() => achievementStore.unlockedTitles);
const currentTitle = computed(() => achievementStore.currentTitle);
const rarityCount = computed(() => achievementStore.getRarityCount);
const currentMilestone = computed(() => achievementStore.getCurrentMilestone);
const allTitles = computed(() => allTitlesData);

const progressColor = computed(() => {
  const pct = achievementProgress.value.percentage;
  if (pct >= 80) return '#67c23a';
  if (pct >= 50) return '#409eff';
  if (pct >= 20) return '#e6a23c';
  return '#909399';
});

const milestoneCompletion = computed(() => {
  if (!currentMilestone.value) return 0;
  return achievementStore.getMilestoneCompletion(currentMilestone.value.id);
});

const milestonesWithStatus = computed(() => {
  return milestones.map(m => ({
    ...m,
    completed: achievementStore.unlockedMilestones.includes(m.id),
    isCurrent: !achievementStore.unlockedMilestones.includes(m.id) && 
      (m.stage === 1 || achievementStore.unlockedMilestones.find(
        id => milestones.find(ml => ml.id === id)?.stage === m.stage - 1
      ))
  }));
});

const getAchievementsByCategory = (category) => {
  return achievementStore.getAchievementsByCategory(category);
};

const getMilestoneCompletion = (milestoneId) => {
  return achievementStore.getMilestoneCompletion(milestoneId);
};

const isTitleUnlocked = (titleName) => {
  return achievementStore.unlockedTitles.includes(titleName);
};

const selectTitle = (title) => {
  if (isTitleUnlocked(title.name)) {
    achievementStore.setCurrentTitle(title.name);
  }
};

const getRarityTagType = (rarity) => {
  const typeMap = {
    common: 'info',
    rare: 'primary',
    epic: 'warning',
    legendary: 'danger'
  };
  return typeMap[rarity] || 'info';
};

const getResourceName = (key) => {
  const resourceMap = {
    food: '食物',
    water: '淡水',
    wood: '木材',
    stone: '石头'
  };
  return resourceMap[key] || key;
};
</script>

<style scoped>
.achievement-dialog :deep(.el-dialog__body) {
  padding-top: 10px;
  max-height: 600px;
  overflow-y: auto;
}

.achievement-tabs {
  margin-top: 10px;
}

.overview-section {
  padding: 10px 0;
}

.overview-stats {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
}

.stat-item {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 12px;
}

.stat-icon {
  font-size: 40px;
  margin-right: 16px;
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: 28px;
  font-weight: bold;
  color: #303133;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}

.progress-section,
.rarity-section,
.current-milestone {
  margin-bottom: 25px;
}

.progress-section h4,
.rarity-section h4,
.current-milestone h4,
.category-section h4 {
  margin: 0 0 15px 0;
  font-size: 16px;
  color: #303133;
}

.rarity-list {
  display: flex;
  gap: 20px;
}

.rarity-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rarity-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.rarity-name {
  font-size: 14px;
  color: #606266;
}

.rarity-count {
  font-size: 14px;
  font-weight: bold;
  color: #303133;
}

.milestone-card.current {
  display: flex;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
}

.milestone-card.current .milestone-icon {
  font-size: 48px;
  margin-right: 20px;
}

.milestone-card.current .milestone-info {
  flex: 1;
}

.milestone-card.current .milestone-name {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 6px;
}

.milestone-card.current .milestone-desc {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 10px;
}

.milestone-card.current .milestone-progress :deep(.el-progress-bar__outer) {
  background-color: rgba(255, 255, 255, 0.3);
}

.category-section {
  margin-bottom: 30px;
}

.category-icon {
  margin-right: 8px;
}

.achievement-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 15px;
}

.achievement-card {
  display: flex;
  padding: 16px;
  border-radius: 10px;
  border: 2px solid #e4e7ed;
  background: #f5f7fa;
  transition: all 0.3s ease;
}

.achievement-card.unlocked {
  cursor: default;
}

.achievement-card.locked {
  opacity: 0.6;
}

.achievement-icon {
  font-size: 36px;
  margin-right: 14px;
}

.achievement-info {
  flex: 1;
}

.achievement-name {
  font-size: 15px;
  font-weight: bold;
  margin-bottom: 6px;
  color: #303133;
}

.achievement-desc {
  font-size: 12px;
  color: #606266;
  margin-bottom: 8px;
  line-height: 1.4;
}

.milestones-section {
  padding: 10px 0;
}

.milestone-timeline {
  position: relative;
  padding-left: 30px;
}

.milestone-timeline::before {
  content: '';
  position: absolute;
  left: 14px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #e4e7ed;
}

.milestone-timeline-item {
  position: relative;
  padding-bottom: 25px;
}

.milestone-timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-dot {
  position: absolute;
  left: -30px;
  top: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #f5f7fa;
  border: 2px solid #dcdfe6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  color: #909399;
}

.milestone-timeline-item.completed .timeline-dot {
  background: #67c23a;
  border-color: #67c23a;
  color: white;
}

.milestone-timeline-item.current .timeline-dot {
  background: #409eff;
  border-color: #409eff;
  color: white;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(64, 158, 255, 0.4); }
  50% { box-shadow: 0 0 0 8px rgba(64, 158, 255, 0); }
}

.timeline-content {
  background: #f5f7fa;
  padding: 16px;
  border-radius: 8px;
}

.milestone-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.milestone-header .milestone-icon {
  font-size: 24px;
}

.milestone-header .milestone-name {
  font-size: 16px;
  font-weight: bold;
  color: #303133;
  flex: 1;
}

.milestone-desc {
  font-size: 14px;
  color: #606266;
  margin-bottom: 10px;
}

.milestone-reward {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 13px;
}

.reward-label {
  color: #909399;
}

.reward-item {
  background: #ecf5ff;
  color: #409eff;
  padding: 2px 8px;
  border-radius: 4px;
}

.milestone-progress-wrapper {
  margin-top: 8px;
}

.titles-section {
  padding: 10px 0;
}

.current-title-section {
  margin-bottom: 25px;
  text-align: center;
}

.current-title-section h4 {
  margin: 0 0 15px 0;
  font-size: 16px;
  color: #303133;
  text-align: left;
}

.current-title-display {
  display: inline-block;
}

.title-badge {
  display: inline-block;
  padding: 12px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 18px;
  font-weight: bold;
  border-radius: 30px;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.titles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 15px;
}

.title-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 10px;
  border-radius: 10px;
  border: 2px solid #e4e7ed;
  background: #f5f7fa;
  cursor: default;
  transition: all 0.3s ease;
}

.title-card.unlocked {
  cursor: pointer;
}

.title-card.unlocked:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.title-card.current {
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3);
}

.title-icon {
  font-size: 36px;
  margin-bottom: 10px;
}

.title-name {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 6px;
  text-align: center;
  color: #909399;
}

.title-card.unlocked .title-name {
  color: #303133;
}

.title-rarity {
  font-size: 12px;
  color: #909399;
}
</style>
