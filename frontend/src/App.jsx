import { MotionConfig } from 'motion/react'
import { LoginPage } from './pages/LoginPage'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LoginPage />
    </MotionConfig>
  )
}

export default App
