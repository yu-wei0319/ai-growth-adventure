import { useState } from 'react'
import { GameState, Equipment, Boss, AICompanion } from '../types/index'

const initialState: GameState = {
  currentStage: 'home',
  stage1: {
    equipment: [
      {
        id: 'personality',
        name: '性格分析卡',
        description: '了解自己的能力',
        emoji: '🎯',
        collected: false,
      },
      {
        id: 'emotion',
        name: '情绪宣泄卡',
        description: '治愈的力量',
        emoji: '💜',
        collected: false,
      },
      {
        id: 'question',
        name: '问题求助卡',
        description: '解答者',
        emoji: '❓',
        collected: false,
      },
      {
        id: 'knowledge',
        name: '日常知识卡',
        description: '搜索替代品',
        emoji: '📚',
        collected: false,
      },
    ],
    ready: false,
  },
  stage2: {
    bosses: [
      {
        id: 'rhetoric',
        name: '话术Boss',
        skill: '话术大师',
        emoji: '🗣️',
        defeated: false,
        reward: '传播力增强',
      },
      {
        id: 'scheme',
        name: '方案Boss',
        skill: '方案设计师',
        emoji: '📋',
        defeated: false,
        reward: '想法变现',
      },
      {
        id: 'manuscript',
        name: '文稿Boss',
        skill: '文稿编写',
        emoji: '📝',
        defeated: false,
        reward: '高效创作',
      },
      {
        id: 'script',
        name: '脚本Boss',
        skill: '脚本创意',
        emoji: '🎬',
        defeated: false,
        reward: '表达能力',
      },
      {
        id: 'visual',
        name: '画面Boss',
        skill: '视觉创意',
        emoji: '🎨',
        defeated: false,
        reward: '视觉表达',
      },
    ],
    skills: [],
  },
  stage3: {
    companions: [
      {
        id: 'jimeng',
        name: '即梦',
        emoji: '✨',
        ability: '唯美质感视频',
        unlocked: false,
      },
      {
        id: 'doubao',
        name: '豆包',
        emoji: '🎉',
        ability: '多风格创意',
        unlocked: false,
      },
      {
        id: 'xiaoyunque',
        name: '小云雀',
        emoji: '🎵',
        ability: '高级质感制作',
        unlocked: false,
      },
    ],
    videoStyles: [],
  },
  stage4: {
    homeCompanions: [
      {
        id: 'chat',
        name: 'Chat',
        emoji: '🤖',
        ability: '图片生成与分析',
        unlocked: false,
      },
      {
        id: 'lancezhishi',
        name: '兰斯博士',
        emoji: '🔬',
        ability: '文化研讨与共创',
        unlocked: false,
      },
      {
        id: 'qianwen',
        name: '千问',
        emoji: '💡',
        ability: 'PPT生成与优化',
        unlocked: false,
      },
    ],
  },
  stage5: {
    agentUnlocked: false,
  },
}

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialState)

  const collectEquipment = (equipmentId: string) => {
    setGameState((prev) => ({
      ...prev,
      stage1: {
        ...prev.stage1,
        equipment: prev.stage1.equipment.map((eq) =>
          eq.id === equipmentId ? { ...eq, collected: true } : eq
        ),
      },
    }))
  }

  const checkStage1Ready = () => {
    const allCollected = gameState.stage1.equipment.every((eq) => eq.collected)
    if (allCollected && !gameState.stage1.ready) {
      setGameState((prev) => ({
        ...prev,
        stage1: { ...prev.stage1, ready: true },
      }))
    }
    return allCollected
  }

  const defeatBoss = (bossId: string) => {
    setGameState((prev) => ({
      ...prev,
      stage2: {
        ...prev.stage2,
        bosses: prev.stage2.bosses.map((boss) =>
          boss.id === bossId ? { ...boss, defeated: true } : boss
        ),
        skills: [
          ...prev.stage2.skills,
          prev.stage2.bosses.find((b) => b.id === bossId)?.skill || '',
        ],
      },
    }))
  }

  const unlockCompanion = (companionId: string) => {
    setGameState((prev) => ({
      ...prev,
      stage3: {
        ...prev.stage3,
        companions: prev.stage3.companions.map((comp) =>
          comp.id === companionId ? { ...comp, unlocked: true } : comp
        ),
      },
    }))
  }

  const unlockHomeCompanion = (companionId: string) => {
    setGameState((prev) => ({
      ...prev,
      stage4: {
        homeCompanions: prev.stage4.homeCompanions.map((comp) =>
          comp.id === companionId ? { ...comp, unlocked: true } : comp
        ),
      },
    }))
  }

  const unlockAgent = () => {
    setGameState((prev) => ({
      ...prev,
      stage5: { agentUnlocked: true },
    }))
  }

  return {
    gameState,
    collectEquipment,
    checkStage1Ready,
    defeatBoss,
    unlockCompanion,
    unlockHomeCompanion,
    unlockAgent,
  }
}
