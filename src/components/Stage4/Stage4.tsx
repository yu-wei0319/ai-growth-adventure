import { motion } from 'framer-motion'

interface Stage4Props {
  onNext: () => void
  onPrev: () => void
}

const Stage4 = ({ onNext, onPrev }: Stage4Props) => {
  const aiCompanions = [
    { name: 'Chat', emoji: '🤖', ability: '图片生成与分析' },
    { name: '兰斯博士', emoji: '🔬', ability: '文化研讨与共创' },
    { name: '千问', emoji: '💡', ability: 'PPT生成与优化' },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-purple-600">
          🏛️ 阶段4: 智慧家园
        </h2>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <p className="text-lg text-gray-700 mb-8">
            建立小家园，汇聚所有AI伙伴，共同成长！
          </p>
          
          <div className="mb-8">
            <h3 className="text-xl font-bold text-pink-600 mb-4">智慧家园的伙伴 🏡</h3>
            <div className="grid grid-cols-3 gap-4">
              {aiCompanions.map((companion, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  className="bg-gradient-to-br from-purple-100 to-pink-100 p-4 rounded-lg hover:shadow-lg"
                >
                  <p className="text-4xl mb-2">{companion.emoji}</p>
                  <p className="font-bold text-purple-700">{companion.name}</p>
                  <p className="text-sm text-gray-600">{companion.ability}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-pink-600 mb-4">家园成就 🌟</h3>
            <div className="space-y-3 text-left">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📊</span>
                <p className="text-gray-700">生成面见分析图 - 数据可视化</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">📑</span>
                <p className="text-gray-700">制作精美PPT - 展示优化</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">💬</span>
                <p className="text-gray-700">共创邀约话术 - 传播力增强</p>
              </div>
            </div>
          </div>

          <p className="text-gray-600 italic">
            家园充满能量，每个伙伴都在绽放光彩！
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onPrev}
            className="btn-secondary text-lg px-8 py-4"
          >
            ← 返回阶段3
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary text-lg px-8 py-4"
          >
            进入最后一章 →
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}

export default Stage4
