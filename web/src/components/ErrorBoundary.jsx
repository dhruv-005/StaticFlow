import React from 'react'
import { AlertTriangle } from 'lucide-react'
import VoltButton from './VoltButton'

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('StaticFlow ErrorBoundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-void flex items-center justify-center p-6 text-center font-mono">
          <div className="max-w-md bg-panel border border-line p-8 rounded-xl space-y-4">
            <div className="inline-flex p-3 rounded-lg bg-volt/10 text-volt">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-display text-ink font-bold">Terminal Interface Anomaly</h2>
            <p className="text-sm text-mute">
              A runtime exception occurred. The system has safely halted the active view.
            </p>
            <VoltButton onClick={() => window.location.assign('/')} className="w-full">
              RELOAD WORKSPACE →
            </VoltButton>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
