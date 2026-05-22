import { motion } from 'framer-motion'

interface Stage2Props {
  onNext: () => void
  onPrev: () => void
}

const Stage2 = ({ onNext, onPrev }: Stage2Props) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-purple-600">
          💼 阶段2: 工作战士
        </h2>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <p className="text-lg text-gray-700 mb-6">
            AI融入工作流程，升级打怪获得技能...
          </p>
          
          <div className="space-y-4 text-left mb-8">
            <div className="flex items-center gap-3">
              <span className="text-2xl">💬</span>
              <p className="text-gray-700">话术助手 - 传播力增强</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📋</span>
              <p className="text-gray-700">方案共创 - 想法变现</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📝</span>
              <p className="text-gray-700">文稿撰写 - 高效创作</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎥</span>
              <p className="text-gray-700">脚本创意 - 表达能力</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎨</span>
              <p className="text-gray-700">画面方案 - 视觉创意</p>
            </div>
          </div>

          <p className="text-gray-600 italic mb-6">
            每个Boss战都是一次技能升级，专业能力边界不断扩大
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onPrev}
            className="btn-secondary text-lg px-8 py-4"
          >
            ← 返回阶段1
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary text-lg px-8 py-4"
          >
            进入阶段3 →
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}

export default Stage2
