import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'
import { accessDecision } from './authorization.js'
export default function ProtectedRoute({ roles }) {
  const { user } = useAuth()
  const location = useLocation()
  const decision = accessDecision(user, roles)
  if (decision === 'login') return <Navigate to="/login" state={{from: location.pathname}} replace />
  if (decision === 'denied') return <Navigate to="/forbidden" replace />
  return <Outlet />
}
