import { motion } from 'framer-motion'
import './Character.css'

interface CharacterProps {
  isReady?: boolean
  stage?: 1 | 2 | 3 | 4 | 5
  onClick?: () => void
  equipped?: string[]
}

const Character = ({ isReady = false, stage = 1, onClick, equipped = [] }: CharacterProps) => {
  const getCharacterStyle = () => {
    const baseSize = 'w-32 h-32 md:w-48 md:h-48'
    const stageColors: Record<number, string> = {
      1: 'bg-gradient-to-br from-purple-200 to-pink-200',
      2: 'bg-gradient-to-br from-purple-300 to-pink-300',
      3: 'bg-gradient-to-br from-purple-400 to-pink-400',
      4: 'bg-gradient-to-br from-purple-300 to-pink-300',
      5: 'bg-gradient-to-br from-purple-500 to-pink-500',
    }

    return `${baseSize} ${stageColors[stage]}`
  }

  return (
    <motion.div
      className="character-container"
      onClick={onClick}
      whileHover={onClick ? { scale: 1.1 } : {}}
      whileTap={onClick ? { scale: 0.95 } : {}}
    >
      <motion.div
        className={`${getCharacterStyle()} rounded-full flex items-center justify-center cursor-pointer shadow-2xl relative overflow-hidden`}
        animate={isReady ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {/* 角色主体 */}
        <div className="text-6xl md:text-8xl animate-float">👩‍💼</div>

        {/* 装备动画显示 */}
        {equipped.length > 0 && (
          <motion.div className="absolute inset-0 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 0.3 }}>
            <div className="flex flex-wrap gap-2 justify-center">
              {equipped.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-2xl"
                >
                  ✨
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Ready状态指示 */}
        {isReady && (
          <motion.div className="absolute -top-4 -right-4 bg-green-400 text-white px-3 py-1 rounded-full text-sm font-bold" animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }}>
            ✅ Ready
          </motion.div>
        )}
      </motion.div>

      {/* 点击提示 */}
      {onClick && !isReady && (
        <motion.p className="mt-4 text-purple-600 font-semibold" animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          👆 点击我开始冒险
        </motion.p>
      )}
    </motion.div>
  )
}

export default Character
