import { useState } from 'react'
import VoltButton from '../components/VoltButton'

export default function Feedback() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = () => {
    if (!supabase) {
      window.location.href = `mailto:dhruv005@example?subject=Feedback from StaticFlow`
      return
    }
    setLoading(true)
    supabase.from('feedback').insert({ name, email, message })
      .then(({ data, error }) => {
        if (error) {
          VoltButton.toast(error.message, 'error')
        } else {
          VoltButton.toast('MESSAGE SENT — THANK YOU')
          setName('')
setEmail('')
setMessage('')
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  return (
    <div className="p-8 max-w-lg">
      <h1 className="font-display font-bold text-2xl">Talk to the builder.</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div>
          <label className="block text-sm text-mute mb-2">Name (optional)</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim"
          />
        </div>
        <div>
          <label className="block text-sm text-mute mb-2">Email (optional)</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim"
          />
        </div>
        <div>
          <label className="block text-sm text-mute mb-2">Message (required)</label>
          <textarea
            rows={5}
            maxLength={2000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim"
            required
          ></textarea>
        </div>
        <VoltButton type="submit" disabled={loading} className="mt-6 w-full">
          {loading ? 'Sending…' : 'SEND MESSAGE →'}
        </VoltButton>
      </form>
    </div>
  )
}
