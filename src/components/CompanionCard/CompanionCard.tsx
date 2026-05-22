import { motion } from 'framer-motion'
import { AICompanion } from '../../types/index'

interface CompanionCardProps {
  companion: AICompanion
  onClick: () => void
  size?: 'small' | 'medium' | 'large'
}

const CompanionCard = ({ companion, onClick, size = 'medium' }: CompanionCardProps) => {
  const sizeClasses = {
    small: 'p-4 text-2xl',
    medium: 'p-6 text-4xl',
    large: 'p-8 text-5xl',
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.08, y: -10 }}
      onClick={onClick}
      className={`${sizeClasses[size]} rounded-2xl cursor-pointer shadow-lg transition-all duration-300 bg-gradient-to-br from-purple-200 to-pink-200 hover:shadow-2xl`}
    >
      <motion.div className="mb-3" animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        {companion.emoji}
      </motion.div>
      <h3 className="font-bold text-purple-700 mb-2">{companion.name}</h3>
      <p className="text-sm text-gray-600">{companion.ability}</p>
      {companion.unlocked && (
        <motion.div className="mt-3 text-center" initial={{ scale: 0 }} animate={{ scale: 1 }}>
          <span className="inline-block bg-green-400 text-white px-3 py-1 rounded-full text-xs font-bold">✓ 已解锁</span>
        </motion.div>
      )}
    </motion.div>
  )
}

export default CompanionCard
