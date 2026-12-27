import { useDocs } from "../lib/usePricing"
import VoltButton from "../components/VoltButton"

export default function Docs() {
  const [selectedSlug, setSelectedSlug] = useState(null)
  const { docs, isLoading } = useDocs()

  if (isLoading) return null

  const selectedDoc = docs.find(d => d.slug === selectedSlug) || docs[0]

  if (!selectedDoc) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8">
      <div>
        {docs.map((doc) => (
          <button
            key={doc.slug}
            onClick={() => setSelectedSlug(doc.slug)}
            className={`block w-full text-left px-3 py-2 rounded-lg font-mono text-sm mb-1 ${
              selectedSlug === doc.slug
                ? 'text-volt border-l-2 border-volt bg-raise/50'
                : 'text-mute hover:text-ink hover:bg-raise/30'
            }`}
          >
            {doc.title}
          </button>
        ))}
      </div>
      <div>
        <h1 className="font-display font-bold text-2xl">{selectedDoc.title}</h1>
        <div className="mt-4" dangerouslySetInnerHTML={{ __html: selectedDoc.content }} />
      </div>
    </div>
  )
}
