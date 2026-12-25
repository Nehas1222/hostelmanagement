import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  AuthDecorShapes,
  AuthWelcomePanel,
  LoginForm,
  RegisterForm,
  getRoleConfig,
} from '../features/auth'

const WELCOME_COPY = {
  login: {
    title: 'WELCOME',
    subtitle: 'HOSTEL MANAGEMENT',
    description:
      'Manage rooms, resident check-ins, attendance, and daily operations smoothly from one unified dashboard.',
    documentTitle: 'Sign in — Hostel Management',
    ariaLabel: 'Sign in',
  },
  register: {
    title: 'JOIN US',
    subtitle: 'HOSTEL MANAGEMENT',
    description:
      'Choose your role to create an account and access tailored hostel management features seamlessly.',
    documentTitle: 'Sign up — Hostel Management',
    ariaLabel: 'Sign up',
  },
}

export function AuthPage({ initialMode = 'login', initialRole = null }) {
  const [mode, setMode] = useState(initialMode)
  const [selectedRole, setSelectedRole] = useState(initialRole)

  const activeRoleConfig = mode === 'register' ? getRoleConfig(selectedRole) : null
  const copy = activeRoleConfig
    ? {
        title: activeRoleConfig.welcomeTitle,
        subtitle: activeRoleConfig.welcomeSubtitle,
        description: activeRoleConfig.welcomeDescription,
        documentTitle: `${activeRoleConfig.formTitle} — Hostel Management`,
        ariaLabel: activeRoleConfig.formTitle,
      }
    : WELCOME_COPY[mode]

  const panelKey =
    mode === 'register' && selectedRole ? `register-${selectedRole}` : mode

  useEffect(() => {
    document.title = copy.documentTitle
  }, [copy.documentTitle])

  const handleGoToRegister = () => {
    setSelectedRole(null)
    setMode('register')
  }

  const handleGoToLogin = () => {
    setSelectedRole(null)
    setMode('login')
  }

  const handleForgotPassword = () => {
    // Wire up password reset route or modal here
  }

  const handleOtherSignIn = () => {
    // Wire up SSO / Google / OTP auth flow here
  }

  return (
    <main className="min-h-screen w-full bg-white">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-label={copy.ariaLabel}
        className="relative grid min-h-screen w-full grid-cols-1 overflow-hidden bg-white lg:grid-cols-[1.12fr_0.88fr]"
      >
        <AuthDecorShapes mode={mode} />

        <AuthWelcomePanel
          mode={panelKey}
          title={copy.title}
          subtitle={copy.subtitle}
          description={copy.description}
        />

        <div className="relative z-10 flex w-full items-center justify-center overflow-x-clip">
          <AnimatePresence mode="wait" initial={false}>
            {mode === 'login' ? (
              <LoginForm
                key="login"
                onForgotPassword={handleForgotPassword}
                onOtherSignIn={handleOtherSignIn}
                onSignUp={handleGoToRegister}
              />
            ) : (
              <RegisterForm
                key="register"
                selectedRole={selectedRole}
                onSelectRole={setSelectedRole}
                onSignIn={handleGoToLogin}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.section>
    </main>
  )
}
