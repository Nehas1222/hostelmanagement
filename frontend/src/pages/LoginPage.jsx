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
    <main className="flex min-h-screen w-full items-center justify-center p-4 sm:p-6 md:p-10">
      <motion.section
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Sign in"
        className="relative grid w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-[22px] bg-white shadow-[0_30px_80px_-20px_rgba(4,28,64,0.48)] lg:min-h-[540px] lg:grid-cols-[1.12fr_0.88fr]"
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
