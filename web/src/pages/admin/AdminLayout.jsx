import { Outlet } from 'react-router-dom'
import VoltButton from '../../components/VoltButton'
import { supabase } from '../../lib/supabase'

export default function AdminLayout() {
  const [session, setSession] = useState(undefined)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    supabase.auth.onAuthStateChange((_e, s) => setSession(s))
  }, [])

  if (!session) return <Navigate to="/admin/login" replace />

  return (
    <div className="min-h-screen bg-void text-ink font-display">
      <aside className="w-56 border-r border-line bg-void flex flex-col z-40">
        <header className="p-4 border-b border-line">
          <VoltButton className="w-full justify-start">
            <span className="font-mono font-medium tracking-widest text-volt">▚ ADMIN</span>
          </VoltButton>
        </header>
        <nav className="flex-1 py-4">
          <NavLink
            to="/admin"
            className="flex items-center gap-3 px-4 py-2.5 text-sm relative text-mute hover:text-ink hover:bg-raise/50"
            exact
          >
            <span className="absolute left-0 inset-y-1 w-[3px] bg-volt rounded-r" />
            <svg size={16} className="text-[14]" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14m0 0l-7-7h7m0 0l-7 7h7"/><path fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M12 2v4m0 12v-4"/></svg>
            Dashboard
          </NavLink>
          <NavLink to="/admin/content" className="flex items-center gap-3 px-4 py-2.5 text-sm relative text-mute hover:text-ink hover:bg-raise/50">
            <svg size={16} xmlns="http://www.w3.org/2000/svg"><path fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M14 2H6a2 2 0 0 0-2 2v2l8 8 8-8V6a2 2 0 0 0-2-2zm7 5h3a3 3 0 0 1 3 3v3h3v-3a3 3 0 0 1 3-3h3v-3H6v3H3v-3a3 3 0 0 1 3-3h3"/></svg>
            Content
          </NavLink>
          <NavLink to="/admin/features" className="flex items-center gap-3 px-4 py-2.5 text-sm relative text-mute hover:text-ink hover:bg-raise/50">
            <svg size={16} xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="3"/><path fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M19 21l-7-5-5 7"/></svg>
            Features
          </NavLink>
          <NavLink to="/admin/pricing" className="flex items-center gap-3 px-4 py-2.5 text-sm relative text-mute hover:text-ink hover:bg-raise/50">
            <svg size={16} xmlns="http://www.w3.org/2000/svg"><path d="M12 2v4m0 12v-4m3-3h3a4 4 0 0 1 4 4v3h4v-3a4 4 0 0 1-4-4H7v3zm7-10V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4h12z"/></svg>
            Pricing
          </NavLink>
          <NavLink to="/admin/prompts" className="flex items-center gap-3 px-4 py-2.5 text-sm relative text-mute hover:text-ink hover:bg-raise/50">
            <svg size={16} xmlns="http://www.w3.org/2000/svg"><path d="M12 2v4m0 12v-4m3-3h3a4 4 0 0 1 4 4v3h4v-3a4 4 0 0 1-4-4H7v3zm7-10V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4h12z"/></svg>
            Prompts
          </NavLink>
          <NavLink to="/admin/docs" className="flex items-center gap-3 px-4 py-2.5 text-sm relative text-mute hover:text-ink hover:bg-raise/50">
            <svg size={16} xmlns="http://www.w3.org/2000/svg"><path d="M19 21l-7-5-5 7"/><path fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M18 18l-3-3m3-3v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2H3v-2s-2-2-2-3a2 2 0 0 1 2-2h.5a2 2 0 0 1 2 1.5v7a2 2 0 0 1-1.9 3.1m5.6 1.8c.47-.13.5-.38.5-.82v-.5c0-.57-.13-1.07-.38-1.4m-4.6 0c-.13-.38-.38-.82-.5-1.08m4.22.15c.38.07.5.41.5.85v.4c0 .57.13 1.07.38 1.4m2.26.05c.58.03.58.18.5.5a3 3 0 0 1 .5 2.75m7.58-5.8c-.37.65-.82 1.67-1.58 2.18m-6.38 5.83c.18.57.38 1.13.58 1.7m3.02-1.83c.38-.07.5-.41.5-.82v-.5c0-.57-.13-1.07-.38-1.4"/>
</svg>
            Docs
          </NavLink>
          <NavLink to="/admin/changelog" className="flex items-center gap-3 px-4 py-2.5 text-sm relative text-mute hover:text-ink hover:bg-raise/50">
            <svg size={16} xmlns="http://www.w3.org/2000/svg"><path d="M12 22c4.4 0 8-3.6 8-8v-2.3c0-2.08-.5-3.9-1.75-5.5M12 2v4l10 15h-13l-1-10H12v4zm0-6l-2.5 10a2 2 0 0 0 2 1.9H2l-2-10a2 2 0 0 0-2-1.9H12v4z"/></svg>
            Changelog
          </NavLink>
          <NavLink to="/admin/feedback" className="flex items-center gap-3 px-4 py-2.5 text-sm relative text-mute hover:text-ink hover:bg-raise/50">
            <svg size={16} xmlns="http://www.w3.org/2000/svg"><path d="M21 7a4 4 0 0 0-8 0 4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0-8 0M5 11a5 5 0 0 0 5 5 5 5 0 0 0 5-5 5 5 0 0 0-5-5z"/></svg>
            Feedback
          </NavLink>
          <NavLink to="/admin/newsletter" className="flex items-center gap-3 px-4 py-2.5 text-sm relative text-mute hover:text-ink hover:bg-raise/50">
            <svg size={16} xmlns="http://www.w3.org/2000/svg"><path d="M22 2l-10 15-5-5L5 22l10-15L22 2z"/></svg>
            Newsletter
          </NavLink>
          <NavLink to="/admin/settings" className="flex items-center gap-3 px-4 py-2.5 text-sm relative text-mute hover:text-ink hover:bg-raise/50">
            <svg size={16} xmlns="http://www.w3.org/2000/svg"><path d="M16 7a2 2 0 0 1 2 2v5h2v-5M5 7a2 2 0 0 0-2-2v5H2v-5M7 7h6v4H7v-4zm-3-3v2h2l3 3 5-5H5v-2zm3.5 3.5c0 .67.5 1 1 1 .66 0 1-.83.88-1.24l2.78-2.78c.11-.11.11-.3.09-.49l-3.5 3.5zm7.75-6.75c0 .67.5 1 1 1s1 .5 1 1v2.5c0 .67-.5 1-1 1s-1-.5-1-1v-2.5c0-.67.5-1 1-1zm-6.75 6.75c0 .67.5 1 1 1s1 .5 1 1v2.5c0 .67-.5 1-1 1s-1-.5-1-1v-2.5c0-.67.5-1-1-1zm7.75-6.75c0 .67.5 1 1 1s1 .5 1 1v2.5c0 .67-.5 1-1 1s-1-.5-1-1v-2.5c0-.67.5-1-1-1z"/></svg>
            Settings
          </NavLink>
        </nav>
      </aside>
      <div className="md:ml-56 p-8">
        <Outlet />
        <footer className="mt-8 border-t border-line pt-8">
          <VoltButton
            onClick={() => supabase.auth.signOut()}
            className="w-full justify-center mb-4"
          >
            Sign Out
          </VoltButton>
          <VoltButton variant="ghost" href="/" className="w-full justify-center">
            VIEW SITE &
rarr;
          </VoltButton>
        </footer>
      </div>
    </div>
  )
}
