import React from 'react'
import { Navigate } from 'react-router-dom'

export function AdminGuard({ children }) {
  const authed = localStorage.getItem('staticflow_admin_session') === 'active'
  if (!authed) {
    return <Navigate to="/admin/login" replace />
  }
  return children
}

export default AdminGuard
