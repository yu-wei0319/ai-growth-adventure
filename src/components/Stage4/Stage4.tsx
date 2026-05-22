import { useState } from 'react'
import { motion } from 'framer-motion'
import Character from '../Character/Character'
import CompanionCard from '../CompanionCard/CompanionCard'
import { useGameState } from '../../hooks/useGameState'

interface Stage4Props {
  onNext: () => void
  onPrev: () => void
}

const Stage4 = ({ onNext, onPrev }: Stage4Props) => {
  const { gameState, unlockHomeCompanion } = useGameState()
  const [showHome, setShowHome] = useState(true)

  const companions = gameState.stage4.homeCompanions
  const unlockedCount = companions.filter((c) => c.unlocked).length
  const allUnlocked = unlockedCount === companions.length

  const handleUnlock = (companionId: string) => {
    unlockHomeCompanion(companionId)
  }

  const achievements = [
    { icon: '📊', text: '面见分析图' },
    { icon: '📑', text: '精美PPT' },
    { icon: '🎯', text: '邀约话术' },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          🏛️ 阶段4: 智慧家园
        </h1>
        <p className="text-xl text-gray-700 mb-6">建立家园，汇聚AI伙伴，共同成长</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => setShowHome(!showHome)}
          className="btn-primary text-lg px-8 py-4 mb-6"
        >
          {showHome ? '隐藏' : '显示'}家园 ({unlockedCount}/3)
        </motion.button>
      </motion.div>

      {/* 家园背景 */}
      {showHome && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-5xl mb-12 p-12 bg-gradient-to-b from-purple-100 via-pink-50 to-purple-50 rounded-3xl border-4 border-purple-300 shadow-2xl"
        >
          {/* 家园标题 */}
          <h2 className="text-3xl font-bold text-purple-700 mb-12 text-center">🏠 智慧小家园</h2>

          {/* 角色在家园中 */}
          <motion.div className="flex justify-center mb-12">
            <Character stage={4} equipped={companions.filter((c) => c.unlocked).map((c) => c.emoji)} />
          </motion.div>

          {/* 伙伴们围绕 */}
          <h3 className="text-2xl font-bold text-purple-600 mb-8 text-center">👥 家园伙伴</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {companions.map((companion) => (
              <motion.div key={companion.id} layout>
                <div onClick={() => handleUnlock(companion.id)}>
                  <CompanionCard companion={companion} onClick={() => handleUnlock(companion.id)} size="medium" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* 家园成就 */}
          <h3 className="text-2xl font-bold text-purple-600 mb-6 text-center">🏆 家园成就</h3>
          <div className="grid grid-cols-3 gap-4">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                className="p-4 bg-white rounded-lg text-center shadow-md"
              >
                <p className="text-3xl mb-2">{achievement.icon}</p>
                <p className="font-semibold text-gray-700 text-sm">{achievement.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 进度条 */}
      <motion.div className="w-full max-w-2xl mb-12">
        <div className="flex justify-between items-center mb-2">
          <span className="text-purple-600 font-semibold">家园建设进度</span>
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
          className="w-full max-w-2xl mb-12 p-8 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl text-center border-2 border-green-400"
        >
          <motion.p className="text-2xl font-bold text-green-600 mb-2" animate={{ y: [0, -10, 0] }} transition={{ duration: 1, repeat: Infinity }}>
            ✨ 家园充满能量！
          </motion.p>
          <p className="text-gray-700">所有伙伴已齐聚，家园已建成，准备展望未来！</p>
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
          ← 返回阶段3
        </motion.button>
        {allUnlocked && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary text-lg px-8 py-4"
          >
            进入阶段5: 展望未来 →
          </motion.button>
        )}
      </div>
    </div>
  )
}

export default Stage4
