import React, { Suspense, lazy, useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ToastProvider } from './components/Toast'
import ErrorBoundary from './components/ErrorBoundary'
import { AuthProvider } from './lib/useAuth'
import Layout from './components/Layout'
import AdminGuard from './components/AdminGuard'
import trackView from './lib/trackView'

const Home = lazy(() => import('./pages/Home'))
const Studio = lazy(() => import('./pages/Studio'))
const Library = lazy(() => import('./pages/Library'))
const Docs = lazy(() => import('./pages/Docs'))
const Roadmap = lazy(() => import('./pages/Roadmap'))
const Pricing = lazy(() => import('./pages/Pricing'))
const Changelog = lazy(() => import('./pages/Changelog'))
const Feedback = lazy(() => import('./pages/Feedback'))
const Login = lazy(() => import('./pages/Login'))
const Signup = lazy(() => import('./pages/Signup'))
const NotFound = lazy(() => import('./pages/NotFound'))

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'))
const Dashboard = lazy(() => import('./pages/admin/Dashboard'))
const ContentEditor = lazy(() => import('./pages/admin/ContentEditor'))
const FeaturesManager = lazy(() => import('./pages/admin/FeaturesManager'))
const PricingManager = lazy(() => import('./pages/admin/PricingManager'))
const PromptsManager = lazy(() => import('./pages/admin/PromptsManager'))
const DocsManager = lazy(() => import('./pages/admin/DocsManager'))
const ChangelogManager = lazy(() => import('./pages/admin/ChangelogManager'))
const FeedbackInbox = lazy(() => import('./pages/admin/FeedbackInbox'))
const NewsletterList = lazy(() => import('./pages/admin/NewsletterList'))
const Settings = lazy(() => import('./pages/admin/Settings'))

function PageTracker() {
  const location = useLocation()
  useEffect(() => {
    trackView(location.pathname || '/')
  }, [location])
  return null
}

function Loader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-xs font-mono text-volt tracking-widest animate-pulse">LOADING_MODULE...</div>
    </div>
  )
}

export function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <AuthProvider>
          <HashRouter>
            <PageTracker />
            <Suspense fallback={<Loader />}>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/studio" element={<Studio />} />
                  <Route path="/library" element={<Library />} />
                  <Route path="/docs" element={<Docs />} />
                  <Route path="/roadmap" element={<Roadmap />} />
                  <Route path="/pricing" element={<Pricing />} />
                  <Route path="/changelog" element={<Changelog />} />
                  <Route path="/feedback" element={<Feedback />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/admin/login" element={<AdminLogin />} />
                  <Route path="/admin" element={<AdminGuard><AdminLayout /></AdminGuard>}>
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
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </Suspense>
          </HashRouter>
        </AuthProvider>
      </ToastProvider>
    </ErrorBoundary>
  )
}
export default App
