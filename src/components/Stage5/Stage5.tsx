import { motion } from 'framer-motion'
import Character from '../Character/Character'
import { useGameState } from '../../hooks/useGameState'

interface Stage5Props {
  onPrev: () => void
}

const Stage5 = ({ onPrev }: Stage5Props) => {
  const { gameState } = useGameState()

  const stage3Companions = gameState.stage3.companions.filter((c) => c.unlocked)
  const stage4Companions = gameState.stage4.homeCompanions.filter((c) => c.unlocked)
  const allCompanions = [...stage3Companions, ...stage4Companions]

  const agentCapabilities = [
    { icon: '⚙️', text: '自动化任务执行' },
    { icon: '🧠', text: '智能决策与优化' },
    { icon: '🔄', text: '工作流程自动化' },
    { icon: '📈', text: '效率倍增' },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent animate-pulse">
          🔮 阶段5: 展望未来
        </h1>
        <p className="text-xl text-gray-700 mb-6">所有伙伴齐聚，展望AI Agent的无限可能</p>
      </motion.div>

      {/* 主角展示 */}
      <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="mb-12">
        <Character stage={5} equipped={allCompanions.map((c) => c.emoji)} />
      </motion.div>

      {/* 伙伴汇聚展示 */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-5xl mb-12 p-8 bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl shadow-2xl">
        <h2 className="text-3xl font-bold text-purple-700 mb-8 text-center">👥 所有伙伴齐聚一堂</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {allCompanions.map((companion, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="p-4 bg-white rounded-2xl text-center shadow-lg hover:shadow-xl transition-shadow"
            >
              <p className="text-4xl mb-2">{companion.emoji}</p>
              <p className="font-bold text-purple-600 text-sm">{companion.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AI Agent展示 */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl mb-12 p-8 bg-gradient-to-br from-purple-200 to-pink-200 rounded-3xl border-4 border-purple-400 shadow-2xl">
        <motion.div className="text-6xl mb-4 text-center" animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity }}>
          🚀
        </motion.div>
        <h2 className="text-3xl font-bold text-purple-700 mb-4 text-center">⭐ 待解锁: AI Agent</h2>
        <p className="text-lg text-gray-800 mb-6 text-center font-semibold">
          下一代技能：在工作中熟练运��AI Agent
        </p>

        {/* Agent能力展示 */}
        <div className="grid grid-cols-2 gap-4">
          {agentCapabilities.map((capability, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.15 }}
              className="p-4 bg-white rounded-lg"
            >
              <p className="text-3xl mb-2">{capability.icon}</p>
              <p className="font-semibold text-purple-700 text-sm">{capability.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 展望文字 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-2xl mb-12 p-8 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border-2 border-yellow-300 text-center"
      >
        <p className="text-xl text-gray-800 mb-4">
          这不是结束，这是新的开始。
        </p>
        <p className="text-lg text-gray-700 leading-relaxed">
          与小人和所有AI伙伴一起，继续探索AI的力量，让更多可能变成现实，用AI Agent打造智能工作流程，让效率倍增！
        </p>
        <motion.div className="mt-6 text-5xl" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
          ✨💜🚀
        </motion.div>
      </motion.div>

      {/* 返回按钮 */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onPrev}
        className="btn-secondary text-lg px-8 py-4 mb-6"
      >
        ← 返回阶段4
      </motion.button>

      {/* 底部彩蛋提示 */}
      <motion.div className="mt-8 text-center text-gray-600" animate={{ y: [0, 10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
        <p className="text-sm">感谢观看我的AI成长之旅 🙏</p>
        <p className="text-sm mt-2">期待与你一起探索AI的无限可能！</p>
      </motion.div>
    </div>
  )
}

export default Stage5
