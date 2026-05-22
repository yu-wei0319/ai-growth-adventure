import { motion } from 'framer-motion'

interface NavigationProps {
  currentStage: 'home' | 1 | 2 | 3 | 4 | 5
  onStageChange: (stage: 'home' | 1 | 2 | 3 | 4 | 5) => void
}

const Navigation = ({ currentStage, onStageChange }: NavigationProps) => {
  const stages = [
    { id: 1, label: '阶段1: 情感陪伴者', emoji: '🎯' },
    { id: 2, label: '阶段2: 工作战士', emoji: '💼' },
    { id: 3, label: '阶段3: 视频创意官', emoji: '🎬' },
    { id: 4, label: '阶段4: 智慧家园', emoji: '🏛️' },
    { id: 5, label: '阶段5: 展望未来', emoji: '🔮' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => onStageChange('home')}
            className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
          >
            🎮 AI成长进化记
          </motion.button>
        </div>
        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
          {stages.map((stage) => (
            <motion.button
              key={stage.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onStageChange(stage.id as 1 | 2 | 3 | 4 | 5)}
              className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 text-sm ${
                currentStage === stage.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-2">{stage.emoji}</span>
              <span className="hidden sm:inline">{stage.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navigation
