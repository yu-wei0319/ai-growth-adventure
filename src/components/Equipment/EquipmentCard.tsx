import { motion } from 'framer-motion'
import { Equipment } from '../../types/index'

interface EquipmentCardProps {
  equipment: Equipment
  onClick: () => void
}

const EquipmentCard = ({ equipment, onClick }: EquipmentCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05, y: -10 }}
      onClick={onClick}
      className={`p-6 rounded-2xl cursor-pointer shadow-lg transition-all duration-300 ${
        equipment.collected
          ? 'bg-gradient-to-br from-green-200 to-emerald-200 ring-2 ring-green-400'
          : 'bg-gradient-to-br from-purple-100 to-pink-100 hover:shadow-xl'
      }`}
    >
      <motion.div className="text-4xl mb-3" animate={equipment.collected ? { rotate: 360, scale: 1.2 } : {}} transition={{ duration: 0.6 }}>
        {equipment.emoji}
      </motion.div>
      <h3 className="font-bold text-purple-700 mb-2">{equipment.name}</h3>
      <p className="text-sm text-gray-600 mb-3">{equipment.description}</p>
      {equipment.collected && <p className="text-green-600 font-semibold text-sm">✓ 已收集</p>}
    </motion.div>
  )
}

export default EquipmentCard
