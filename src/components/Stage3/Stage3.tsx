import { useState } from 'react'
import { motion } from 'framer-motion'
import Character from '../Character/Character'
import CompanionCard from '../CompanionCard/CompanionCard'
import { useGameState } from '../../hooks/useGameState'

interface Stage3Props {
  onNext: () => void
  onPrev: () => void
}

const Stage3 = ({ onNext, onPrev }: Stage3Props) => {
  const { gameState, unlockCompanion } = useGameState()
  const [showCompanions, setShowCompanions] = useState(true)

  const companions = gameState.stage3.companions
  const unlockedCount = companions.filter((c) => c.unlocked).length
  const allUnlocked = unlockedCount === companions.length

  const handleUnlock = (companionId: string) => {
    unlockCompanion(companionId)
  }

  const videoStyles = [
    { name: '唯美风', emoji: '🌸' },
    { name: '赛博风', emoji: '🤖' },
    { name: '高级质感', emoji: '✨' },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          🎬 阶段3: 视频创意官
        </h1>
        <p className="text-xl text-gray-700 mb-6">从探索到高效，掌握多个AI视频伙伴</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => setShowCompanions(!showCompanions)}
          className="btn-primary text-lg px-8 py-4 mb-6"
        >
          {showCompanions ? '隐藏' : '显示'}伙伴 ({unlockedCount}/3)
        </motion.button>
      </motion.div>

      {/* 角色展示 */}
      <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="mb-12">
        <Character isReady={unlockedCount > 0} stage={3} equipped={companions.filter((c) => c.unlocked).map((c) => c.emoji)} />
      </motion.div>

      {/* 伙伴卡片 */}
      {showCompanions && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-5xl mb-12">
          <h2 className="text-2xl font-bold text-purple-600 mb-6 text-center">🤝 AI伙伴团队</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {companions.map((companion) => (
              <motion.div key={companion.id} layout>
                <div onClick={() => handleUnlock(companion.id)}>
                  <CompanionCard companion={companion} onClick={() => handleUnlock(companion.id)} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* 视频风格展示 */}
          <h2 className="text-2xl font-bold text-purple-600 mb-6 text-center">🎨 视频风格演变</h2>
          <div className="grid grid-cols-3 gap-4 mb-12">
            {videoStyles.map((style, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                className="p-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl text-center hover:shadow-lg transition-shadow"
              >
                <p className="text-4xl mb-2">{style.emoji}</p>
                <p className="font-bold text-purple-700">{style.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 进度条 */}
      <motion.div className="w-full max-w-2xl mb-12">
        <div className="flex justify-between items-center mb-2">
          <span className="text-purple-600 font-semibold">伙伴招募进度</span>
          <span className="text-purple-600 font-semibold">{unlockedCount}/3</span>
        </div>
        <motion.div className="h-4 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
            initial={{ width: 0 }}
            animate={{ width: `${(unlockedCount / 3) * 100}%` }}
            transition={{ duration: 0.6 }}
          />
        </motion.div>
      </motion.div>

      {/* 成就解锁提示 */}
      {allUnlocked && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-full max-w-2xl mb-12 p-8 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl text-center border-2 border-purple-400"
        >
          <motion.p className="text-2xl font-bold text-purple-600 mb-2" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 0.8, repeat: Infinity }}>
            👑 晋升为小领导！
          </motion.p>
          <p className="text-gray-700">三个AI伙伴已全部招募，准备进入家园建设阶段！</p>
        </motion.div>
      )}

      {/* 导航按钮 */}
      <div className="flex gap-4 justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPrev}
          className="btn-secondary text-lg px-8 py-4"
        >
          ← 返回阶段2
        </motion.button>
        {allUnlocked && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary text-lg px-8 py-4"
          >
            进入阶段4: 智慧家园 →
          </motion.button>
        )}
      </div>
    </div>
  )
}

export default Stage3
