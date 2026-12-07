import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/authContext.jsx'
import { ROUTES } from '../../data/routes.js'

export default function OrganizerGuard() {
  const { isAuthenticated, isOrganizer, logout } = useAuth()
  const location = useLocation()
  useEffect(() => {
    if (isAuthenticated && !isOrganizer) logout()
  }, [isAuthenticated, isOrganizer, logout])
  if (!isOrganizer) return <Navigate to={ROUTES.ORGANIZER_LOGIN} replace state={{ from: location.pathname }} />
  return <Outlet />
}
