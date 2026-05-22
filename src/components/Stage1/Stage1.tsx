import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Character from '../Character/Character'
import EquipmentCard from '../Equipment/EquipmentCard'
import { useGameState } from '../../hooks/useGameState'

interface Stage1Props {
  onNext: () => void
}

const Stage1 = ({ onNext }: Stage1Props) => {
  const { gameState, collectEquipment, checkStage1Ready } = useGameState()
  const [showEquipment, setShowEquipment] = useState(false)
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null)

  const handleEquipmentClick = (equipmentId: string) => {
    if (!gameState.stage1.equipment.find((e) => e.id === equipmentId)?.collected) {
      collectEquipment(equipmentId)
      setSelectedEquipment(equipmentId)
      setTimeout(() => setSelectedEquipment(null), 600)
    }
  }

  useEffect(() => {
    checkStage1Ready()
  }, [gameState.stage1.equipment])

  const equipment = gameState.stage1.equipment
  const collectedCount = equipment.filter((e) => e.collected).length
  const isReady = gameState.stage1.ready

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          🎯 阶段1: 情感陪伴者
        </h1>
        <p className="text-xl text-gray-700 mb-6">初识DeepSeek，开启AI对话之旅</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => setShowEquipment(!showEquipment)}
          className="btn-primary text-lg px-8 py-4 mb-6"
        >
          {showEquipment ? '隐藏装备' : '查看装备'} ({collectedCount}/4)
        </motion.button>
      </motion.div>

      {/* 角色展示 */}
      <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="mb-12">
        <Character isReady={isReady} stage={1} onClick={() => setShowEquipment(!showEquipment)} equipped={equipment.filter((e) => e.collected).map((e) => e.emoji)} />
      </motion.div>

      {/* 装备卡片 */}
      {showEquipment && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-4xl mb-12">
          <h2 className="text-2xl font-bold text-purple-600 mb-6 text-center">📦 装备收集</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {equipment.map((eq) => (
              <motion.div key={eq.id} layout>
                <EquipmentCard equipment={eq} onClick={() => handleEquipmentClick(eq.id)} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Ready状态提示 */}
      {isReady && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-full max-w-2xl mb-12 p-8 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl text-center border-2 border-green-400"
        >
          <motion.p className="text-2xl font-bold text-green-600 mb-2" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 0.6, repeat: Infinity }}>
            🎉 小人已变身Ready状态！
          </motion.p>
          <p className="text-gray-700">所有装备已齐全，准备进入下一阶段冒险！</p>
        </motion.div>
      )}

      {/* 进度条 */}
      <motion.div className="w-full max-w-2xl mb-12">
        <div className="flex justify-between items-center mb-2">
          <span className="text-purple-600 font-semibold">收集进度</span>
          <span className="text-purple-600 font-semibold">{collectedCount}/4</span>
        </div>
        <motion.div className="h-4 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
            initial={{ width: 0 }}
            animate={{ width: `${(collectedCount / 4) * 100}%` }}
            transition={{ duration: 0.6 }}
          />
        </motion.div>
      </motion.div>

      {/* 下一步按钮 */}
      {isReady && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="btn-primary text-lg px-8 py-4"
        >
          进入阶段2: 工作战士 →
        </motion.button>
      )}
    </div>
  )
}

export default Stage1
