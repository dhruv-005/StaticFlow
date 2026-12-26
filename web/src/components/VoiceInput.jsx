export default function VoiceInput({ onFinal }) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
  if (!SpeechRecognition) return null

  const [recognition, setRecognition] = useState(null)
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')

  useEffect(() => {
    if (!SpeechRecognition) return
    setRecognition(new SpeechRecognition())
    const sr = recognition
    sr.lang = 'en-US'
    sr.interimResults = false
    sr.continuous = false
  }, [])

  const startListening = () => {
    if (!recognition) return
    setListening(true)
    setTranscript('')
    recognition.start()
  }

  useEffect(() => {
    if (!recognition) return
    recognition.onresult = (event) => {
      let final = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript
        }
      }
      if (final) {
        setTranscript(final)
        onFinal(final)
        setListening(false)
        recognition.stop()
      }
    }
    recognition.onend = () => {
      setListening(false)
    }
  }, [recognition])

  return (
    <button
      onClick={startListening}
      className="relative inline-flex items-center gap-2 px-4 py-2 bg-void border border-line rounded-lg font-mono text-sm text-mote hover:text-ink focus:outline-none focus:ring-2 focus:ring-volt"
    >
      <svg
        className="w-5 h-5"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 1 8 21 12 12 16 21" />
      </svg>
      {listening && (
        <div
          className="absolute -inset-0.5 rounded-full border border-volt animate-ping"
        />
      )}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="w-4 h-4 -mr-1"
      >
        <path d="M13 2L3 14h8l-1 8H5" />
      </svg>
    </button>
  )
}
