import { useState } from "react"
import VoltButton from "../components/VoltButton"

export default function Studio() {
  const [iframeLoaded, setIframeLoaded] = useState(false)

  return (
    <div>
      <h1 className="font-display font-bold text-3xl">Studio</h1>
      <p className="font-mono text-sm text-mute mt-2">live engine &middot; huggingface zerogpu</p>
      <div className="mt-6 flex gap-3">
        <VoltButton variant="ghost" onClick={() => setKey((k) => k + 1)}>REFRESH</VoltButton>
        <VoltButton variant="ghost" href="https://dhruv005-staticflow.hf.space">
          OPEN EXTERNAL &rarr;
        </VoltButton>
      </div>
      {!iframeLoaded && (
        <div className="absolute inset-0 flex items-center justify-center pt-24 text-center">
          <span className="font-mono text-sm text-mute loading-overlay">loading engine…</span>
        </div>
      )}
      <div
        className="mt-6 rounded-xl border border-line overflow-hidden"
        style={{ height: "calc(100vh - 280px)", minHeight: "500px" }}
        loading="lazy"
        onLoad={() => setIframeLoaded(true)}
      >
        <iframe
          key={key}
          src="https://dhruv005-staticflow.hf.space"
          className="w-full h-full"
          title="StaticFlow Studio"
        />
      </div>
    </div>
  )
}
