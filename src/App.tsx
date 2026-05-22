import { useState } from 'react'
import { motion } from 'framer-motion'
import './App.css'
import Navigation from './components/Navigation/Navigation'
import Stage1 from './components/Stage1/Stage1'
import Stage2 from './components/Stage2/Stage2'
import Stage3 from './components/Stage3/Stage3'
import Stage4 from './components/Stage4/Stage4'
import Stage5 from './components/Stage5/Stage5'
import HomePage from './components/HomePage/HomePage'

function App() {
  const [currentStage, setCurrentStage] = useState<'home' | 1 | 2 | 3 | 4 | 5>('home')

  const renderStage = () => {
    switch (currentStage) {
      case 'home':
        return <HomePage onStart={() => setCurrentStage(1)} />
      case 1:
        return <Stage1 onNext={() => setCurrentStage(2)} />
      case 2:
        return <Stage2 onNext={() => setCurrentStage(3)} onPrev={() => setCurrentStage(1)} />
      case 3:
        return <Stage3 onNext={() => setCurrentStage(4)} onPrev={() => setCurrentStage(2)} />
      case 4:
        return <Stage4 onNext={() => setCurrentStage(5)} onPrev={() => setCurrentStage(3)} />
      case 5:
        return <Stage5 onPrev={() => setCurrentStage(4)} />
      default:
        return <HomePage onStart={() => setCurrentStage(1)} />
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50"
    >
      <Navigation 
        currentStage={currentStage} 
        onStageChange={setCurrentStage}
      />
      <main className="pt-20">
        {renderStage()}
      </main>
    </motion.div>
  )
}

export default App
