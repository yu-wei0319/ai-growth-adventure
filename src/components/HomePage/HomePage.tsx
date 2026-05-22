import { motion } from 'framer-motion'

interface HomePageProps {
  onStart: () => void
}

const HomePage = ({ onStart }: HomePageProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🎮 AI成长进化记
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-700 mb-8"
        >
          从对话到智慧，一段有趣的成长之旅
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="space-y-4 mb-8 text-lg text-gray-600"
        >
          <p>📖 跟随小人的冒险，解锁AI的力量</p>
          <p>🎮 收集装备、升级技能、建立家园</p>
          <p>🌟 展现AI如何改变工作和生活</p>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="btn-primary text-lg px-8 py-4 inline-block"
        >
          开启冒险之旅 →
        </motion.button>
      </motion.div>
    </div>
  )
}

export default HomePage
