import React, { useState } from 'react'
import Blueprint from '../components/Blueprint'
import MonoTag from '../components/MonoTag'
import VoltButton from '../components/VoltButton'
import VoiceInput from '../components/VoiceInput'
import { Terminal, ExternalLink, RefreshCw, Zap } from 'lucide-react'

export function Studio() {
  const [iframeKey, setIframeKey] = useState(0)
  const hfUrl = 'https://dhruv005-staticflow.hf.space'

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-ink font-sans">NEURAL STUDIO WORKBENCH</h1>
            <MonoTag variant="volt">09 ENGINES ONLINE</MonoTag>
          </div>
          <p className="text-xs font-mono text-mute mt-1">
            ZeroGPU Accelerated Inference Hub // 8 Specialized Tabs
          </p>
        </div>

        <div className="flex items-center gap-3">
          <VoiceInput onCommand={(cmd) => {}} />
          <VoltButton variant="outline" className="text-xs" onClick={() => setIframeKey(k => k + 1)}>
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reload Frame</span>
          </VoltButton>
          <a
            href={hfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-volt border border-volt/30 rounded bg-volt/5 hover:bg-volt/10 transition-colors"
          >
            <span>Open Standalone</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <Blueprint className="p-2 border-line bg-void overflow-hidden">
        <div className="w-full h-[850px] relative rounded">
          <iframe
            key={iframeKey}
            src={hfUrl}
            title="StaticFlow Neural Studio"
            className="w-full h-full border-0 rounded bg-void"
            allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
            sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-downloads"
          />
        </div>
      </Blueprint>
    </div>
  )
}

export default Studio
