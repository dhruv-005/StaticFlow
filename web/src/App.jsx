import React, { lazy, Suspense } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { ToastProvider } from './components/Toast'
import { trackView } from './lib/trackView'
import { CommandPalette } from './components/CommandPalette'
import { AIAssistant } from './components/AIAssistant'

const Home = lazy(() => import('./pages/Home'))
const Studio = lazy(() => import('./pages/Studio'))
const Library = lazy(() => import('./pages/Library'))
const Docs = lazy(() => import('./pages/Docs'))
const Roadmap = lazy(() => import('./pages/Roadmap'))
const Pricing = lazy(() => import('./pages/Pricing'))
const Changelog = lazy(() => import('./pages/Changelog'))
const Feedback = lazy(() => import('./pages/Feedback'))

function NotFoundPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <CrosshairCard className="text-center">
        <h1 className="font-display font-bold text-3xl">404</h1>
        <p className="font-mono text-mute mt-2">route not found</p>
        <VoltButton to="/" className="mt-6">GO HOME</VoltButton>
      </CrosshairCard>
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <HashRouter>
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[60vh]">
            <span className="font-mono text-sm text-mute">loading…</span>
          </div>
        }>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/library" element={<Library />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/changelog" element={<Changelog />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="content" element={<ContentEditor />} />
              <Route path="features" element={<FeaturesManager />} />
              <Route path="pricing" element={<PricingManager />} />
              <Route path="prompts" element={<PromptsManager />} />
              <Route path="docs" element={<DocsManager />} />
              <Route path="changelog" element={<ChangelogManager />} />
              <Route path="feedback" element={<FeedbackInbox />} />
              <Route path="newsletter" element={<NewsletterList />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </Suspense>
        <AIAssistant />
        <CommandPalette />
      </HashRouter>
    </ToastProvider>
  )
}
