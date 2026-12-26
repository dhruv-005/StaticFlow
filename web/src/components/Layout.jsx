import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Blueprint from './Blueprint'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import Footer from './Footer'

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-void text-ink font-display">
      <Blueprint />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <div className="fixed inset-0 bg-void/60 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}
      <div className="md:ml-60">
        <TopBar onMenuClick={() => setSidebarOpen(true)} />
        <main className="max-w-[1100px] mx-auto px-6 py-10">
          <Outlet />
        </main>
        <Footer />
      </div>
      <CommandPalette />
    </div>
  )
}
