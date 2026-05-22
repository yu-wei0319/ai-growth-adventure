import { motion } from 'framer-motion'

interface Stage5Props {
  onPrev: () => void
}

const Stage5 = ({ onPrev }: Stage5Props) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          🔮 阶段5: 展望未来
        </h2>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="mb-8">
            <motion.p
              className="text-lg text-gray-700 mb-6"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ⭐ 待解锁的新技能：AI Agent
            </motion.p>
          </div>

          <div className="mb-8 p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl">
            <h3 className="text-2xl font-bold text-purple-700 mb-4">🎯 AI Agent的力量</h3>
            <p className="text-gray-700 mb-4">
              在工作中熟练运用，打造智能工作流程
            </p>
            <div className="space-y-3 text-left">
              <p className="text-gray-600">✨ 自动化任务执行能力</p>
              <p className="text-gray-600">✨ 智能决策与优化</p>
              <p className="text-gray-600">✨ 工作流程自动化</p>
              <p className="text-gray-600">✨ 效率倍增</p>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-xl font-bold text-pink-600 mb-4">所有伙伴齐聚一堂 👥</p>
            <p className="text-gray-700 text-lg">
              与小人和所有已掌握的AI伙伴一起，展望AI Agent在工作中的无限可能！
            </p>
          </div>

          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl mb-6"
          >
            🚀
          </motion.div>

          <p className="text-gray-600 italic">
            这不是结束，这是新的开始。继续探索AI的力量，让更多可能变成现实！
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPrev}
          className="btn-secondary text-lg px-8 py-4"
        >
          ← 返回阶段4
        </motion.button>
      </motion.div>
    </div>
  )
}

export default Stage5
