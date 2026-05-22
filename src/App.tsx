import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

type Stage = 1 | 2 | 3 | 4 | 5

function App() {
  const [currentStage, setCurrentStage] = useState<Stage>(1)
  const [unlockedStages, setUnlockedStages] = useState<Stage[]>([1])

  const handleStageComplete = (stage: Stage) => {
    const nextStage = (stage + 1) as Stage
    if (nextStage <= 5 && !unlockedStages.includes(nextStage)) {
      setUnlockedStages([...unlockedStages, nextStage])
    }
    if (nextStage <= 5) {
      setCurrentStage(nextStage)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-purple-50">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-purple-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎮</span>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI成长进化记
            </h1>
          </div>
          <div className="text-sm text-gray-600">
            已解锁阶段: {unlockedStages.length}/5
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed left-0 top-24 bottom-0 w-20 bg-white/50 backdrop-blur-md border-r border-purple-200 flex flex-col items-center pt-4 gap-2">
        {([1, 2, 3, 4, 5] as Stage[]).map((stage) => (
          <motion.button
            key={stage}
            onClick={() => unlockedStages.includes(stage) && setCurrentStage(stage)}
            disabled={!unlockedStages.includes(stage)}
            whileHover={unlockedStages.includes(stage) ? { scale: 1.1 } : {}}
            className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
              currentStage === stage
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                : unlockedStages.includes(stage)
                ? 'bg-purple-200 text-purple-700 hover:bg-purple-300'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-50'
            }`}
          >
            {stage}
          </motion.button>
        ))}
      </div>

      {/* Main Content */}
      <div className="ml-20 pt-24 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            {currentStage === 1 && (
              <Stage1Key onComplete={() => handleStageComplete(1)} />
            )}
            {currentStage === 2 && (
              <Stage2Key onComplete={() => handleStageComplete(2)} />
            )}
            {currentStage === 3 && (
              <Stage3Key onComplete={() => handleStageComplete(3)} />
            )}
            {currentStage === 4 && (
              <Stage4Key onComplete={() => handleStageComplete(4)} />
            )}
            {currentStage === 5 && (
              <Stage5Key onComplete={() => handleStageComplete(5)} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

// Stage Components
function Stage1Key({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center">
        <h2 className="text-4xl font-bold text-purple-600 mb-2">🎯 阶段1：情感陪伴者</h2>
        <p className="text-gray-600">初识DeepSeek，收集装备，变身Ready状态</p>
      </div>
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-purple-200">
        <p className="text-gray-700 leading-relaxed">
          你遇见了DeepSeek，开始了AI的旅程。它陪伴你进行情感对话、分析性格、宣泄情绪、解答问题...
        </p>
      </div>
    </motion.div>
  )
}

function Stage2Key({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center">
        <h2 className="text-4xl font-bold text-purple-600 mb-2">💼 阶段2：工作战士</h2>
        <p className="text-gray-600">融入工作流程，升级打怪，获得工作技能</p>
      </div>
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-purple-200">
        <p className="text-gray-700 leading-relaxed">
          AI开始渗透你的工作，帮你出话术、共创方案、写文稿、制作视频脚本、设计画面方案...
        </p>
      </div>
    </motion.div>
  )
}

function Stage3Key({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center">
        <h2 className="text-4xl font-bold text-purple-600 mb-2">🎬 阶段3：视频创意官</h2>
        <p className="text-gray-600">掌握视频制作，招募AI伙伴，晋升小领导</p>
      </div>
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-purple-200">
        <p className="text-gray-700 leading-relaxed">
          你学会了用AI制作视频，从浪费资源到高效创作。招募了即梦、豆包、小云雀等AI伙伴，尝试唯美风、赛博风、高级质感等多种风格。
        </p>
      </div>
    </motion.div>
  )
}

function Stage4Key({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center">
        <h2 className="text-4xl font-bold text-purple-600 mb-2">🏛️ 阶段4：智慧家园</h2>
        <p className="text-gray-600">建立家园，点亮新伙伴，共创成就</p>
      </div>
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-purple-200">
        <p className="text-gray-700 leading-relaxed">
          你建立了一个AI家园，点亮了Chat、兰斯博士、千问等新伙伴。共创分析图、PPT、话术等成就。
        </p>
      </div>
    </motion.div>
  )
}

function Stage5Key({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center">
        <h2 className="text-4xl font-bold text-purple-600 mb-2">🔮 阶段5：展望未来</h2>
        <p className="text-gray-600">解锁AI Agent，展望工作中的应用</p>
      </div>
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-purple-200">
        <p className="text-gray-700 leading-relaxed">
          即将解锁AI Agent，你和所有的AI伙伴一起展望这项新技能在工作中的应用。一切才刚刚开始...
        </p>
      </div>
    </motion.div>
  )
}

export default App
