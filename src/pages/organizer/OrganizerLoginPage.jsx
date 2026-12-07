import { useEffect } from 'react'
import '../../css/organizer.css'
import OrganizerLoginForm from '../../components/organizer/OrganizerLoginForm.jsx'
import AccessibilityBar from '../../components/layout/AccessibilityBar.jsx'
import { useAuth } from '../../context/authContext.jsx'

export default function OrganizerLoginPage() {
  const { isBuyer, logout } = useAuth()
  useEffect(() => {
    if (isBuyer) logout()
  }, [isBuyer, logout])

  return (
    <>
      <AccessibilityBar />
      <OrganizerLoginForm />
    </>
  )
}

