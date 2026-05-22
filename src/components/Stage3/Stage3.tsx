import { motion } from 'framer-motion'

interface Stage3Props {
  onNext: () => void
  onPrev: () => void
}

const Stage3 = ({ onNext, onPrev }: Stage3Props) => {
  const aiPartners = [
    { name: '即梦', ability: '唯美质感视频' },
    { name: '豆包', ability: '多风格创意' },
    { name: '小云雀', ability: '高级质感制作' },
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
          🎬 阶段3: 视频创意官
        </h2>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <p className="text-lg text-gray-700 mb-8">
            从探索浪费到高效性价比，招募AI伙伴团队！
          </p>
          
          <div className="mb-8">
            <h3 className="text-xl font-bold text-pink-600 mb-4">AI伙伴团队 🤝</h3>
            <div className="grid grid-cols-3 gap-4">
              {aiPartners.map((partner, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  className="bg-gradient-to-br from-purple-100 to-pink-100 p-4 rounded-lg"
                >
                  <p className="text-2xl mb-2">✨</p>
                  <p className="font-bold text-purple-700">{partner.name}</p>
                  <p className="text-sm text-gray-600">{partner.ability}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-pink-600 mb-4">视频风格演变</h3>
            <div className="flex justify-around text-center">
              <div>
                <p className="text-3xl mb-2">🌸</p>
                <p className="text-sm text-gray-700">唯美风</p>
              </div>
              <div>
                <p className="text-3xl mb-2">🤖</p>
                <p className="text-sm text-gray-700">赛博风</p>
              </div>
              <div>
                <p className="text-3xl mb-2">✨</p>
                <p className="text-sm text-gray-700">高级质感</p>
              </div>
            </div>
          </div>

          <p className="text-gray-600 italic">
            小人晋升为「小领导」，引领AI伙伴创作更多内容！
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onPrev}
            className="btn-secondary text-lg px-8 py-4"
          >
            ← 返回阶段2
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary text-lg px-8 py-4"
          >
            进入阶段4 →
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}

export default Stage3
