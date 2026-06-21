// 成就等级
export const AchievementRarity = {
  COMMON: 'common',
  RARE: 'rare',
  EPIC: 'epic',
  LEGENDARY: 'legendary'
};

// 稀有度配置
export const RarityConfig = {
  [AchievementRarity.COMMON]: {
    name: '普通',
    color: '#909399',
    bgColor: '#f4f4f5',
    borderColor: '#d3d4d6'
  },
  [AchievementRarity.RARE]: {
    name: '稀有',
    color: '#409eff',
    bgColor: '#ecf5ff',
    borderColor: '#b3d8ff'
  },
  [AchievementRarity.EPIC]: {
    name: '史诗',
    color: '#8e44ad',
    bgColor: '#f5e6ff',
    borderColor: '#dda0dd'
  },
  [AchievementRarity.LEGENDARY]: {
    name: '传说',
    color: '#e6a23c',
    bgColor: '#fdf6ec',
    borderColor: '#faecd8'
  }
};

// 成就类别
export const AchievementCategory = {
  RESOURCE: 'resource',
  SURVIVAL: 'survival',
  EXPLORATION: 'exploration',
  BUILDING: 'building',
  CRAFTING: 'crafting'
};

// 类别配置
export const CategoryConfig = {
  [AchievementCategory.RESOURCE]: {
    name: '资源采集',
    icon: '📦'
  },
  [AchievementCategory.SURVIVAL]: {
    name: '生存挑战',
    icon: '💪'
  },
  [AchievementCategory.EXPLORATION]: {
    name: '探索发现',
    icon: '🔍'
  },
  [AchievementCategory.BUILDING]: {
    name: '建造创造',
    icon: '🏗️'
  },
  [AchievementCategory.CRAFTING]: {
    name: '制作工艺',
    icon: '🔧'
  }
};

// 成就列表
export const achievements = [
  // 资源采集类
  {
    id: 'first_gather',
    name: '初次尝试',
    description: '完成第一次资源采集',
    category: AchievementCategory.RESOURCE,
    rarity: AchievementRarity.COMMON,
    icon: '🌱',
    condition: { type: 'totalGather', value: 1 },
    reward: { food: 20 },
    unlockTitle: null
  },
  {
    id: 'gather_10',
    name: '勤劳的小手',
    description: '累计完成10次资源采集',
    category: AchievementCategory.RESOURCE,
    rarity: AchievementRarity.COMMON,
    icon: '✋',
    condition: { type: 'totalGather', value: 10 },
    reward: { food: 50, wood: 30 },
    unlockTitle: '新手采集者'
  },
  {
    id: 'gather_50',
    name: '资源大师',
    description: '累计完成50次资源采集',
    category: AchievementCategory.RESOURCE,
    rarity: AchievementRarity.RARE,
    icon: '🏆',
    condition: { type: 'totalGather', value: 50 },
    reward: { food: 100, water: 100, wood: 80, stone: 50 },
    unlockTitle: '资源大师'
  },
  {
    id: 'gather_200',
    name: '永不疲倦',
    description: '累计完成200次资源采集',
    category: AchievementCategory.RESOURCE,
    rarity: AchievementRarity.EPIC,
    icon: '⚡',
    condition: { type: 'totalGather', value: 200 },
    reward: { food: 300, water: 300, wood: 200, stone: 150 },
    unlockTitle: '永动机'
  },

  // 生存类
  {
    id: 'survive_day1',
    name: '初来乍到',
    description: '成功存活1天',
    category: AchievementCategory.SURVIVAL,
    rarity: AchievementRarity.COMMON,
    icon: '🌅',
    condition: { type: 'surviveMinutes', value: 5 },
    reward: { food: 30, water: 30 },
    unlockTitle: '幸存者'
  },
  {
    id: 'survive_day3',
    name: '坚持就是胜利',
    description: '成功存活3天',
    category: AchievementCategory.SURVIVAL,
    rarity: AchievementRarity.RARE,
    icon: '🌞',
    condition: { type: 'surviveMinutes', value: 15 },
    reward: { food: 80, water: 80, wood: 50 },
    unlockTitle: '坚韧不拔'
  },
  {
    id: 'survive_week',
    name: '海岛居民',
    description: '成功存活7天',
    category: AchievementCategory.SURVIVAL,
    rarity: AchievementRarity.EPIC,
    icon: '🏝️',
    condition: { type: 'surviveMinutes', value: 30 },
    reward: { food: 200, water: 200, wood: 150, stone: 100 },
    unlockTitle: '海岛之王'
  },
  {
    id: 'close_call',
    name: '死里逃生',
    description: '资源濒临耗尽后恢复过来',
    category: AchievementCategory.SURVIVAL,
    rarity: AchievementRarity.RARE,
    icon: '😰',
    condition: { type: 'closeCall', value: 1 },
    reward: { food: 50, water: 50 },
    unlockTitle: null
  },

  // 探索类
  {
    id: 'first_explore',
    name: '勇敢的一步',
    description: '完成第一次区域探索',
    category: AchievementCategory.EXPLORATION,
    rarity: AchievementRarity.COMMON,
    icon: '👣',
    condition: { type: 'exploreCount', value: 1 },
    reward: { food: 15 },
    unlockTitle: null
  },
  {
    id: 'explorer_3',
    name: '初级探险家',
    description: '探索3个未知区域',
    category: AchievementCategory.EXPLORATION,
    rarity: AchievementRarity.COMMON,
    icon: '🧭',
    condition: { type: 'exploreCount', value: 3 },
    reward: { food: 30, water: 30 },
    unlockTitle: '探险家'
  },
  {
    id: 'explorer_all',
    name: '地图全开',
    description: '探索所有区域',
    category: AchievementCategory.EXPLORATION,
    rarity: AchievementRarity.EPIC,
    icon: '🗺️',
    condition: { type: 'exploreCount', value: 9 },
    reward: { food: 100, water: 100, wood: 100, stone: 100 },
    unlockTitle: '全域探险家'
  },
  {
    id: 'lucky_find',
    name: '幸运儿',
    description: '探索时发现稀有资源',
    category: AchievementCategory.EXPLORATION,
    rarity: AchievementRarity.RARE,
    icon: '🍀',
    condition: { type: 'luckyFind', value: 3 },
    reward: { wood: 50, stone: 50 },
    unlockTitle: '幸运星'
  },

  // 建造类
  {
    id: 'first_build',
    name: '安营扎寨',
    description: '完成第一次建造',
    category: AchievementCategory.BUILDING,
    rarity: AchievementRarity.COMMON,
    icon: '🏕️',
    condition: { type: 'buildCount', value: 1 },
    reward: { wood: 20 },
    unlockTitle: null
  },
  {
    id: 'shelter_built',
    name: '有房一族',
    description: '建造庇护所',
    category: AchievementCategory.BUILDING,
    rarity: AchievementRarity.RARE,
    icon: '🏠',
    condition: { type: 'buildShelter', value: 1 },
    reward: { food: 50, water: 50 },
    unlockTitle: '建筑师'
  },
  {
    id: 'master_builder',
    name: '建筑大师',
    description: '完成5次建造',
    category: AchievementCategory.BUILDING,
    rarity: AchievementRarity.EPIC,
    icon: '🏰',
    condition: { type: 'buildCount', value: 5 },
    reward: { wood: 200, stone: 150 },
    unlockTitle: '建筑大师'
  },

  // 制作类
  {
    id: 'first_craft',
    name: '心灵手巧',
    description: '完成第一次工具制作',
    category: AchievementCategory.CRAFTING,
    rarity: AchievementRarity.COMMON,
    icon: '🔨',
    condition: { type: 'craftCount', value: 1 },
    reward: { stone: 15 },
    unlockTitle: null
  },
  {
    id: 'tool_master',
    name: '工具达人',
    description: '制作10件工具',
    category: AchievementCategory.CRAFTING,
    rarity: AchievementRarity.RARE,
    icon: '🛠️',
    condition: { type: 'craftCount', value: 10 },
    reward: { wood: 80, stone: 60 },
    unlockTitle: '工匠'
  },
  {
    id: 'legend_crafter',
    name: '传奇工匠',
    description: '制作30件工具',
    category: AchievementCategory.CRAFTING,
    rarity: AchievementRarity.LEGENDARY,
    icon: '⚒️',
    condition: { type: 'craftCount', value: 30 },
    reward: { food: 200, water: 200, wood: 300, stone: 250 },
    unlockTitle: '传奇工匠'
  }
];

// 里程碑列表
export const milestones = [
  {
    id: 'milestone_1',
    name: '生存第一日',
    description: '成功存活并建立基础营地',
    icon: '🌅',
    requirements: {
      surviveMinutes: 5,
      totalGather: 5
    },
    reward: { food: 100, water: 100, wood: 50 },
    stage: 1
  },
  {
    id: 'milestone_2',
    name: '资源储备',
    description: '积累足够的资源应对挑战',
    icon: '📦',
    requirements: {
      totalGather: 20,
      exploreCount: 3
    },
    reward: { food: 150, water: 150, wood: 100, stone: 50 },
    stage: 2
  },
  {
    id: 'milestone_3',
    name: '安身立命',
    description: '建造庇护所并制作工具',
    icon: '🏠',
    requirements: {
      buildShelter: 1,
      craftCount: 3,
      surviveMinutes: 15
    },
    reward: { food: 200, water: 200, wood: 150, stone: 100 },
    stage: 3
  },
  {
    id: 'milestone_4',
    name: '探索全岛',
    description: '探索岛上的每一个角落',
    icon: '🗺️',
    requirements: {
      exploreCount: 9,
      totalGather: 50
    },
    reward: { food: 300, water: 300, wood: 200, stone: 150 },
    stage: 4
  },
  {
    id: 'milestone_5',
    name: '海岛之王',
    description: '成为真正的海岛生存大师',
    icon: '👑',
    requirements: {
      surviveMinutes: 30,
      totalGather: 100,
      craftCount: 10,
      exploreCount: 9
    },
    reward: { food: 500, water: 500, wood: 400, stone: 300 },
    stage: 5
  }
];

// 称号列表（用于单独管理所有称号）
export const titles = [
  { id: 'new_survivor', name: '新手幸存者', rarity: AchievementRarity.COMMON },
  { id: 'gatherer', name: '新手采集者', rarity: AchievementRarity.COMMON },
  { id: 'resource_master', name: '资源大师', rarity: AchievementRarity.RARE },
  { id: 'perpetual_motion', name: '永动机', rarity: AchievementRarity.EPIC },
  { id: 'survivor', name: '幸存者', rarity: AchievementRarity.COMMON },
  { id: 'perseverance', name: '坚韧不拔', rarity: AchievementRarity.RARE },
  { id: 'island_king', name: '海岛之王', rarity: AchievementRarity.EPIC },
  { id: 'explorer', name: '探险家', rarity: AchievementRarity.COMMON },
  { id: 'global_explorer', name: '全域探险家', rarity: AchievementRarity.EPIC },
  { id: 'lucky_star', name: '幸运星', rarity: AchievementRarity.RARE },
  { id: 'architect', name: '建筑师', rarity: AchievementRarity.RARE },
  { id: 'master_builder', name: '建筑大师', rarity: AchievementRarity.EPIC },
  { id: 'craftsman', name: '工匠', rarity: AchievementRarity.RARE },
  { id: 'legend_crafter', name: '传奇工匠', rarity: AchievementRarity.LEGENDARY }
];
