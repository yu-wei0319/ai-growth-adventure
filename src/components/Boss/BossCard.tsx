import { motion } from 'framer-motion'
import { Boss } from '../../types/index'

interface BossCardProps {
  boss: Boss
  onClick: () => void
}

const BossCard = ({ boss, onClick }: BossCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={!boss.defeated ? { scale: 1.08, y: -10 } : {}}
      onClick={() => !boss.defeated && onClick()}
      className={`p-6 rounded-2xl cursor-pointer shadow-lg transition-all duration-300 ${
        boss.defeated
          ? 'bg-gradient-to-br from-gray-200 to-gray-300 opacity-60'
          : 'bg-gradient-to-br from-red-200 to-orange-200 hover:shadow-2xl'
      }`}
    >
      <motion.div
        className="text-6xl mb-3 mx-auto text-center"
        animate={!boss.defeated ? { y: [0, -10, 0] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {boss.emoji}
      </motion.div>
      <h3 className="font-bold text-center text-red-700 mb-2">{boss.name}</h3>
      <p className="text-sm text-gray-700 text-center mb-3">技能: {boss.skill}</p>
      {boss.defeated ? (
        <div className="text-center">
          <p className="text-green-600 font-bold text-sm">✓ 已战胜</p>
          <p className="text-xs text-gray-600 mt-1">获得: {boss.reward}</p>
        </div>
      ) : (
        <button className="w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors text-sm">
          ⚔️ 迎战
        </button>
      )}
    </motion.div>
  )
}

export default BossCard
