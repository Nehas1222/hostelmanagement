import { GraduationCap, Shield, ShieldCheck, Users } from 'lucide-react'

export const AUTH_ROLES = [
  {
    id: 'admin',
    label: 'Admin',
    cardDescription: 'Manage hostel staff, rooms & approvals',
    icon: ShieldCheck,
    formTitle: 'Admin Sign up',
    formSubtitle: 'Register an administrator account to manage hostel operations.',
    welcomeTitle: 'ADMIN PORTAL',
    welcomeSubtitle: 'HOSTEL MANAGEMENT',
    welcomeDescription:
      'Oversee room allocations, resident records, staff schedules, and announcements from one secure dashboard.',
  },
  {
    id: 'student',
    label: 'Student',
    cardDescription: 'Room booking, attendance & notices',
    icon: GraduationCap,
    formTitle: 'Student Sign up',
    formSubtitle: 'Enter your academic and contact details to register.',
    welcomeTitle: 'STUDENT HUB',
    welcomeSubtitle: 'HOSTEL MANAGEMENT',
    welcomeDescription:
      'Access your room details, track daily attendance, submit requests, and stay updated with hostel notices.',
  },
  {
    id: 'parents',
    label: 'Parents',
    cardDescription: 'Monitor ward attendance & updates',
    icon: Users,
    formTitle: 'Parents Sign up',
    formSubtitle: 'Link your account with your ward’s enrollment ID.',
    welcomeTitle: 'PARENT CONNECT',
    welcomeSubtitle: 'HOSTEL MANAGEMENT',
    welcomeDescription:
      'Stay informed about your ward’s attendance, entry-exit updates, and important hostel announcements.',
  },
  {
    id: 'guard',
    label: 'Guard',
    cardDescription: 'Gate logs & visitor verification',
    icon: Shield,
    formTitle: 'Guard Sign up',
    formSubtitle: 'Register your security credentials for gate management.',
    welcomeTitle: 'SECURITY DESK',
    welcomeSubtitle: 'HOSTEL MANAGEMENT',
    welcomeDescription:
      'Log resident entries, verify visitors, monitor gate passes, and maintain campus safety seamlessly.',
  },
]

export function getRoleConfig(roleId) {
  return AUTH_ROLES.find((role) => role.id === roleId) ?? null
}
