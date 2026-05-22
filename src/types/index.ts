// 装备类型
export interface Equipment {
  id: string
  name: string
  description: string
  emoji: string
  collected: boolean
}

// Boss类型
export interface Boss {
  id: string
  name: string
  skill: string
  emoji: string
  defeated: boolean
  reward: string
}

// AI伙伴类型
export interface AICompanion {
  id: string
  name: string
  emoji: string
  ability: string
  unlocked: boolean
}

// 游戏状态
export interface GameState {
  currentStage: 'home' | 1 | 2 | 3 | 4 | 5
  stage1: {
    equipment: Equipment[]
    ready: boolean
  }
  stage2: {
    bosses: Boss[]
    skills: string[]
  }
  stage3: {
    companions: AICompanion[]
    videoStyles: string[]
  }
  stage4: {
    homeCompanions: AICompanion[]
  }
  stage5: {
    agentUnlocked: boolean
  }
}
