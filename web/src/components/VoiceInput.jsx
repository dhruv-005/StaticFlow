import React, { useState } from 'react'
import { Mic, MicOff } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useToast } from './Toast'

export default function VoiceInput() {
  const [listening, setListening] = useState(false)
  const navigate = useNavigate()
  const { addToast } = useToast()

  const toggleListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      addToast('Web Speech API not supported in this browser.', 'warning')
      return
    }

    if (listening) {
      setListening(false)
      return
    }

    try {
      const recognition = new SpeechRecognition()
      recognition.lang = 'en-US'
      recognition.continuous = false
      recognition.interimResults = false

      recognition.onstart = () => {
        setListening(true)
        addToast('Voice command listening: say "studio", "docs", "pricing"...', 'info')
      }

      recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript.toLowerCase()
        addToast(`Heard: "${transcript}"`, 'info')

        if (transcript.includes('studio')) navigate('/studio')
        else if (transcript.includes('doc')) navigate('/docs')
        else if (transcript.includes('price') || transcript.includes('pricing')) navigate('/pricing')
        else if (transcript.includes('road')) navigate('/roadmap')
        else if (transcript.includes('lib') || transcript.includes('registry')) navigate('/library')
        else if (transcript.includes('change')) navigate('/changelog')
        else if (transcript.includes('feed')) navigate('/feedback')
        else if (transcript.includes('admin')) navigate('/admin')
        else if (transcript.includes('home')) navigate('/')
      }

      recognition.onerror = () => setListening(false)
      recognition.onend = () => setListening(false)
      recognition.start()
    } catch {
      setListening(false)
    }
  }

  return (
    <button
      onClick={toggleListening}
      aria-label="Voice Navigation"
      className={`p-1.5 border rounded-lg transition-colors ${
        listening ? 'border-volt bg-volt/10 text-volt animate-pulse' : 'border-line text-mute hover:text-ink'
      }`}
    >
      {listening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
    </button>
  )
}
