export const matchVoiceCommand = (transcript) => {
  const t = transcript.toLowerCase()
  if (t.includes('studio') || t.includes('playground')) return '/studio'
  if (t.includes('doc')) return '/docs'
  if (t.includes('roadmap') || t.includes('feature')) return '/roadmap'
  if (t.includes('pricing')) return '/pricing'
  if (t.includes('library')) return '/library'
  if (t.includes('changelog')) return '/changelog'
  if (t.includes('feedback') || t.includes('contact')) return '/feedback'
  if (t.includes('home')) return '/'
  return null
}
