import { motion } from 'motion/react'
import { AuthDecorShapes, AuthWelcomePanel, LoginForm } from '../features/auth'

export function LoginPage() {
  const handleForgotPassword = () => {
    // Wire up password reset route or modal here
  }

  const handleOtherSignIn = () => {
    // Wire up SSO / Google / OTP auth flow here
  }

  const handleSignUp = () => {
    // Wire up registration route here
  }

  return (
    <main className="min-h-screen w-full bg-white">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Sign in"
        className="relative grid min-h-screen w-full grid-cols-1 overflow-hidden bg-white lg:grid-cols-[1.12fr_0.88fr]"
      >
        <AuthDecorShapes />

        <AuthWelcomePanel />

        <LoginForm
          onForgotPassword={handleForgotPassword}
          onOtherSignIn={handleOtherSignIn}
          onSignUp={handleSignUp}
        />
      </motion.section>
    </main>
  )
}
