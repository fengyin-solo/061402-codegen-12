import { defineStore } from 'pinia';
import { achievements, milestones, RarityConfig } from '../../data/achievements';

export default defineStore('achievement', {
  state: () => ({
    unlockedAchievements: [],
    unlockedMilestones: [],
    unlockedTitles: [],
    currentTitle: null,
    stats: {
      totalGather: 0,
      exploreCount: 0,
      buildCount: 0,
      buildShelter: 0,
      craftCount: 0,
      surviveMinutes: 0,
      closeCall: 0,
      luckyFind: 0
    },
    showNotification: false,
    notificationData: null
  }),

  getters: {
    getUnlockedAchievements: (state) => {
      return achievements.filter(a => state.unlockedAchievements.includes(a.id));
    },
    
    getLockedAchievements: (state) => {
      return achievements.filter(a => !state.unlockedAchievements.includes(a.id));
    },
    
    getAchievementProgress: (state) => {
      return {
        total: achievements.length,
        unlocked: state.unlockedAchievements.length,
        percentage: Math.round((state.unlockedAchievements.length / achievements.length) * 100)
      };
    },
    
    getMilestoneProgress: (state) => {
      return {
        total: milestones.length,
        unlocked: state.unlockedMilestones.length,
        percentage: Math.round((state.unlockedMilestones.length / milestones.length) * 100)
      };
    },
    
    getCurrentMilestone: (state) => {
      const nextMilestone = milestones.find(m => !state.unlockedMilestones.includes(m.id));
      return nextMilestone || null;
    },
    
    getMilestoneCompletion: (state) => (milestoneId) => {
      const milestone = milestones.find(m => m.id === milestoneId);
      if (!milestone) return 0;
      
      let totalRequirements = 0;
      let metRequirements = 0;
      
      for (const [key, value] of Object.entries(milestone.requirements)) {
        totalRequirements++;
        if (state.stats[key] >= value) {
          metRequirements++;
        }
      }
      
      return totalRequirements > 0 ? Math.round((metRequirements / totalRequirements) * 100) : 0;
    },
    
    getRarityCount: (state) => {
      const counts = { common: 0, rare: 0, epic: 0, legendary: 0 };
      achievements.forEach(achievement => {
        if (state.unlockedAchievements.includes(achievement.id)) {
          counts[achievement.rarity]++;
        }
      });
      return counts;
    },
    
    getAchievementsByCategory: (state) => (category) => {
      return achievements.filter(a => a.category === category).map(a => ({
        ...a,
        unlocked: state.unlockedAchievements.includes(a.id)
      }));
    }
  },

  actions: {
    incrementStat(statName, amount = 1) {
      if (this.stats.hasOwnProperty(statName)) {
        this.stats[statName] += amount;
        this.checkAchievements();
        this.checkMilestones();
      }
    },

    setStat(statName, value) {
      if (this.stats.hasOwnProperty(statName)) {
        this.stats[statName] = value;
        this.checkAchievements();
        this.checkMilestones();
      }
    },

    checkAchievements() {
      const newlyUnlocked = [];
      
      for (const achievement of achievements) {
        if (this.unlockedAchievements.includes(achievement.id)) continue;
        
        const { type, value } = achievement.condition;
        if (this.stats[type] >= value) {
          this.unlockedAchievements.push(achievement.id);
          newlyUnlocked.push(achievement);
          
          if (achievement.unlockTitle) {
            this.unlockTitle(achievement.unlockTitle, achievement.rarity);
          }
        }
      }
      
      if (newlyUnlocked.length > 0) {
        for (const achievement of newlyUnlocked) {
          this.showAchievementNotification(achievement);
        }
      }
      
      return newlyUnlocked;
    },

    checkMilestones() {
      const newlyUnlocked = [];
      
      for (const milestone of milestones) {
        if (this.unlockedMilestones.includes(milestone.id)) continue;
        
        let allMet = true;
        for (const [key, value] of Object.entries(milestone.requirements)) {
          if (this.stats[key] < value) {
            allMet = false;
            break;
          }
        }
        
        if (allMet) {
          this.unlockedMilestones.push(milestone.id);
          newlyUnlocked.push(milestone);
        }
      }
      
      if (newlyUnlocked.length > 0) {
        for (const milestone of newlyUnlocked) {
          this.showMilestoneNotification(milestone);
        }
      }
      
      return newlyUnlocked;
    },

    unlockTitle(titleName, rarity) {
      if (!this.unlockedTitles.includes(titleName)) {
        this.unlockedTitles.push(titleName);
        if (!this.currentTitle) {
          this.currentTitle = titleName;
        }
      }
    },

    setCurrentTitle(titleName) {
      if (this.unlockedTitles.includes(titleName) || titleName === null) {
        this.currentTitle = titleName;
      }
    },

    showAchievementNotification(achievement) {
      this.notificationData = {
        type: 'achievement',
        id: achievement.id,
        name: achievement.name,
        description: achievement.description,
        icon: achievement.icon,
        rarity: achievement.rarity,
        rarityConfig: RarityConfig[achievement.rarity],
        reward: achievement.reward,
        title: achievement.unlockTitle
      };
      this.showNotification = true;
    },

    showMilestoneNotification(milestone) {
      this.notificationData = {
        type: 'milestone',
        id: milestone.id,
        name: milestone.name,
        description: milestone.description,
        icon: milestone.icon,
        stage: milestone.stage,
        reward: milestone.reward
      };
      this.showNotification = true;
    },

    hideNotification() {
      this.showNotification = false;
      this.notificationData = null;
    },

    getRewardResources(reward) {
      if (!reward) return [];
      const resourceMap = {
        food: '食物',
        water: '淡水',
        wood: '木材',
        stone: '石头'
      };
      return Object.entries(reward).map(([key, value]) => ({
        name: resourceMap[key] || key,
        value: value,
        key: key
      }));
    },

    resetAchievements() {
      this.unlockedAchievements = [];
      this.unlockedMilestones = [];
      this.unlockedTitles = [];
      this.currentTitle = null;
      this.stats = {
        totalGather: 0,
        exploreCount: 0,
        buildCount: 0,
        buildShelter: 0,
        craftCount: 0,
        surviveMinutes: 0,
        closeCall: 0,
        luckyFind: 0
      };
    }
  }
});
