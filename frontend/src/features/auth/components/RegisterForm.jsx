import { AnimatePresence, motion } from 'motion/react'
import { RoleSelector } from './RoleSelector'
import { AdminRegisterForm } from './register/AdminRegisterForm'
import { StudentRegisterForm } from './register/StudentRegisterForm'
import { ParentRegisterForm } from './register/ParentRegisterForm'
import { GuardRegisterForm } from './register/GuardRegisterForm'

const wrapperVariants = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    x: 24,
    transition: { duration: 0.24, ease: [0.4, 0, 1, 1] },
  },
}

const ROLE_FORM_MAP = {
  admin: AdminRegisterForm,
  student: StudentRegisterForm,
  parents: ParentRegisterForm,
  guard: GuardRegisterForm,
}

export function RegisterForm({
  selectedRole = null,
  onSelectRole,
  onSubmit,
  onSignIn,
}) {
  const SelectedRoleForm = selectedRole ? ROLE_FORM_MAP[selectedRole] : null

  return (
    <motion.div
      variants={wrapperVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="relative z-10 mx-auto flex w-full max-w-[460px] flex-col justify-center px-8 pt-6 pb-10 sm:px-10 lg:min-h-screen lg:max-w-[500px] lg:px-10 lg:py-10 xl:px-12"
    >
      <AnimatePresence mode="wait" initial={false}>
        {SelectedRoleForm ? (
          <SelectedRoleForm
            key={selectedRole}
            onSubmit={onSubmit}
            onBack={() => onSelectRole(null)}
            onSignIn={onSignIn}
          />
        ) : (
          <RoleSelector
            key="role-selector"
            onSelectRole={onSelectRole}
            onSignIn={onSignIn}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
