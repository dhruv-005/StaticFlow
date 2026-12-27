import React from 'react'
import { useNavigate } from 'react-router-dom'
import CrosshairCard from '../components/CrosshairCard'
import VoltButton from '../components/VoltButton'
import MonoTag from '../components/MonoTag'
import { AlertTriangle, Home } from 'lucide-react'

export function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <CrosshairCard className="max-w-md w-full p-8 text-center space-y-6">
        <MonoTag variant="dim">STATUS_CODE // 404</MonoTag>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-mono text-volt">404_VOID</h1>
          <p className="text-xs font-mono text-mute">ERR_ROUTE_TARGET_UNRESOLVED</p>
        </div>
        <p className="text-xs font-sans text-mute">
          The requested route does not map to any active neural engine or terminal interface.
        </p>
        <VoltButton variant="solid" className="w-full justify-center text-xs" onClick={() => navigate('/')}>
          <Home className="w-4 h-4" />
          <span>Return to Base</span>
        </VoltButton>
      </CrosshairCard>
    </div>
  )
}

export default NotFound
