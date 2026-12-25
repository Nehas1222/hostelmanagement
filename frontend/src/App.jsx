import { MotionConfig } from 'motion/react'
import { AuthPage } from './pages/AuthPage'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthPage initialMode="login" />
    </MotionConfig>
  )
}

export default App
