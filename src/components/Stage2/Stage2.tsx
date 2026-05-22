import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Character from '../Character/Character'
import BossCard from '../Boss/BossCard'
import { useGameState } from '../../hooks/useGameState'

interface Stage2Props {
  onNext: () => void
  onPrev: () => void
}

const Stage2 = ({ onNext, onPrev }: Stage2Props) => {
  const { gameState, defeatBoss } = useGameState()
  const [showBattle, setShowBattle] = useState(false)
  const [battleingBoss, setBattleingBoss] = useState<string | null>(null)

  const bosses = gameState.stage2.bosses
  const defeatedCount = bosses.filter((b) => b.defeated).length
  const allDefeated = defeatedCount === bosses.length

  const handleBossBattle = (bossId: string) => {
    setBattleingBoss(bossId)
    setTimeout(() => {
      defeatBoss(bossId)
      setBattleingBoss(null)
    }, 1500)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          💼 阶段2: 工作战士
        </h1>
        <p className="text-xl text-gray-700 mb-6">AI融入工作流程，升级打怪获得技能</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => setShowBattle(!showBattle)}
          className="btn-primary text-lg px-8 py-4 mb-6"
        >
          {showBattle ? '隐藏Boss' : '查看Boss'} ({defeatedCount}/5)
        </motion.button>
      </motion.div>

      {/* 角色展示 */}
      <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="mb-12">
        <Character isReady={defeatedCount > 0} stage={2} equipped={Array(defeatedCount).fill('💪')} />
      </motion.div>

      {/* Boss卡片 */}
      {showBattle && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-5xl mb-12">
          <h2 className="text-2xl font-bold text-purple-600 mb-6 text-center">⚔️ 工作Boss挑战</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {bosses.map((boss) => (
              <motion.div
                key={boss.id}
                layout
                animate={battleingBoss === boss.id ? { scale: [1, 1.2, 0.8, 1] } : {}}
                transition={{ duration: 0.6 }}
              >
                <BossCard boss={boss} onClick={() => handleBossBattle(boss.id)} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 获得的技能展示 */}
      {gameState.stage2.skills.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl mb-12">
          <h2 className="text-2xl font-bold text-purple-600 mb-4 text-center">🏆 已获得技能</h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {gameState.stage2.skills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="px-4 py-2 bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-full font-semibold shadow-lg"
              >
                ✓ {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 进度条 */}
      <motion.div className="w-full max-w-2xl mb-12">
        <div className="flex justify-between items-center mb-2">
          <span className="text-purple-600 font-semibold">战斗进度</span>
          <span className="text-purple-600 font-semibold">{defeatedCount}/5</span>
        </div>
        <motion.div className="h-4 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-red-500 to-orange-500"
            initial={{ width: 0 }}
            animate={{ width: `${(defeatedCount / 5) * 100}%` }}
            transition={{ duration: 0.6 }}
          />
        </motion.div>
      </motion.div>

      {/* 成就解锁提示 */}
      {allDefeated && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-full max-w-2xl mb-12 p-8 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl text-center border-2 border-yellow-400"
        >
          <motion.p className="text-2xl font-bold text-yellow-600 mb-2" animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 1, repeat: Infinity }}>
            ⭐ 所有Boss已战胜！
          </motion.p>
          <p className="text-gray-700">专业能力边界不断扩大，准备进入视频创意阶段！</p>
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
          ← 返回阶段1
        </motion.button>
        {allDefeated && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary text-lg px-8 py-4"
          >
            进入阶段3: 视频创意官 →
          </motion.button>
        )}
      </div>
    </div>
  )
}

export default Stage2
