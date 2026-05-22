import { motion } from 'framer-motion'

interface Stage1Props {
  onNext: () => void
}

const Stage1 = ({ onNext }: Stage1Props) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-purple-600">
          🎯 阶段1: 情感陪伴者
        </h2>
        
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <p className="text-lg text-gray-700 mb-6">
            初识DeepSeek，开启AI对话之旅...
          </p>
          
          <div className="space-y-4 text-left mb-8">
            <div className="flex items-center gap-3">
              <span className="text-2xl">💬</span>
              <p className="text-gray-700">性格分析 - 了解自己的能力</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">💭</span>
              <p className="text-gray-700">情绪宣泄 - 治愈的力量</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">❓</span>
              <p className="text-gray-700">问题求助 - 解答者</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📚</span>
              <p className="text-gray-700">日常知识 - 搜索替代品</p>
            </div>
          </div>

          <p className="text-gray-600 italic mb-6">
            小人穿上各种装备，变身「Ready状态」✅
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="btn-primary text-lg px-8 py-4"
        >
          进入阶段2 →
        </motion.button>
      </motion.div>
    </div>
  )
}

export default Stage1
