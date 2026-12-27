import React, { lazy, Suspense, useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import ToastProvider from './components/Toast'
import trackView from './lib/trackView'
import CommandPalette from './components/CommandPalette'
import AIAssistant from './components/AIAssistant'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import AdminGuard from './components/AdminGuard'

const Home = lazy(() => import('./pages/Home'))
const Studio = lazy(() => import('./pages/Studio'))
const Library = lazy(() => import('./pages/Library'))
const Docs = lazy(() => import('./pages/Docs'))
const Roadmap = lazy(() => import('./pages/Roadmap'))
const Pricing = lazy(() => import('./pages/Pricing'))
const Changelog = lazy(() => import('./pages/Changelog'))
const Feedback = lazy(() => import('./pages/Feedback'))

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'))
const Dashboard = lazy(() => import('./pages/admin/Dashboard'))
const ContentEditor = lazy(() => import('./pages/admin/ContentEditor'))
const FeaturesManager = lazy(() => import('./pages/admin/FeaturesManager'))
const PricingManager = lazy(() => import('./pages/admin/PricingManager'))
const DocsManager = lazy(() => import('./pages/admin/DocsManager'))
const PromptsManager = lazy(() => import('./pages/admin/PromptsManager'))
const ChangelogManager = lazy(() => import('./pages/admin/ChangelogManager'))
const FeedbackInbox = lazy(() => import('./pages/admin/FeedbackInbox'))
const NewsletterList = lazy(() => import('./pages/admin/NewsletterList'))
const Settings = lazy(() => import('./pages/admin/Settings'))

function PageTracker() {
  const location = useLocation()
  useEffect(() => {
    if (typeof trackView === 'function') {
      trackView(location.pathname)
    }
  }, [location])
  return null
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-void flex items-center justify-center font-mono text-volt text-xs">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-volt animate-ping" />
        <span>INITIALIZING STATICFLOW // SYSTEM...</span>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <HashRouter>
          <PageTracker />
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Layout><Home /></Layout>} />
              <Route path="/studio" element={<Layout><Studio /></Layout>} />
              <Route path="/library" element={<Layout><Library /></Layout>} />
              <Route path="/docs" element={<Layout><Docs /></Layout>} />
              <Route path="/roadmap" element={<Layout><Roadmap /></Layout>} />
              <Route path="/pricing" element={<Layout><Pricing /></Layout>} />
              <Route path="/changelog" element={<Layout><Changelog /></Layout>} />
              <Route path="/feedback" element={<Layout><Feedback /></Layout>} />

              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminGuard><AdminLayout /></AdminGuard>}>
                <Route index element={<Dashboard />} />
                <Route path="content" element={<ContentEditor />} />
                <Route path="features" element={<FeaturesManager />} />
                <Route path="pricing" element={<PricingManager />} />
                <Route path="docs" element={<DocsManager />} />
                <Route path="prompts" element={<PromptsManager />} />
                <Route path="changelog" element={<ChangelogManager />} />
                <Route path="feedback" element={<FeedbackInbox />} />
                <Route path="newsletter" element={<NewsletterList />} />
                <Route path="settings" element={<Settings />} />
              </Route>

              <Route path="*" element={<Layout><Home /></Layout>} />
            </Routes>
          </Suspense>
          <AIAssistant />
        </HashRouter>
      </ToastProvider>
    </ErrorBoundary>
  )
}
