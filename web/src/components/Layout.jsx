import React, { useState } from 'react'
import TopBar from './TopBar'
import Sidebar from './Sidebar'
import Footer from './Footer'
import Blueprint from './Blueprint'
import CommandPalette from './CommandPalette'

export default function Layout({ children }) {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-void text-ink font-mono relative selection:bg-volt selection:text-void flex flex-col justify-between">
      <Blueprint />
      <div>
        <TopBar
          onOpenPalette={() => setPaletteOpen(true)}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        <div className="flex">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
            {children}
          </main>
        </div>
      </div>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  )
}
