import { useState } from 'react'
import useStore from '../store'
import CoachCard from '../components/CoachCard'
import ConsentNotice from '../components/ConsentNotice'

// Keeping the component name and route the same, but functionally this is now a Voices page
export default function Coaches() {
  // Store bindings
  const voices = useStore((s) => s.voices)
  const addVoice = useStore((s) => s.addVoice)

  // Voice Design form state
  const [designPrompt, setDesignPrompt] = useState('')
  const [pitch, setPitch] = useState(5)
  const [aggressiveness, setAggressiveness] = useState(5)
  const [mockery, setMockery] = useState(5)
  const [vulgarity, setVulgarity] = useState(3)

  // Voice Cloning form state
  const [cloneName, setCloneName] = useState('')
  const [cloneFile, setCloneFile] = useState(null)
  const [cloneConsent, setCloneConsent] = useState(false)


  const genId = () => (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`)

  // Handlers
  const onCreateDesign = (e) => {
    e.preventDefault()
    if (!designPrompt.trim()) return
    const id = genId()
    const name = `Designed Voice ${voices.length + 1}`
    addVoice({
      id,
      name,
      type: 'design',
      description: designPrompt.trim(),
      settings: { pitch: Number(pitch), aggressiveness: Number(aggressiveness), mockery: Number(mockery), vulgarity: Number(vulgarity) },
    })
    setDesignPrompt('')
    setPitch(5)
    setAggressiveness(5)
    setMockery(5)
    setVulgarity(3)
  }

  const onCloneVoice = (e) => {
    e.preventDefault()
    if (!cloneName.trim() || !cloneFile || !cloneConsent) return
    const id = genId()
    const url = URL.createObjectURL(cloneFile)
    addVoice({ id, name: cloneName.trim(), type: 'clone', cloneSampleUrl: url })
    setCloneName('')
    setCloneFile(null)
    setCloneConsent(false)
    // Optionally revoke later after rendering/usage; leaving as is for preview functionality in this session
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-xl font-semibold text-gray-900">Voices</h1>

      {/* Voice Design */}
      <section className="mt-4">
        <h2 className="text-lg font-medium text-gray-800">Voice Design</h2>
        <form onSubmit={onCreateDesign} className="mt-3 grid grid-cols-1 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700">Describe your voice: accent, tone, style…</label>
            <textarea
              value={designPrompt}
              onChange={(e) => setDesignPrompt(e.target.value)}
              rows={4}
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="e.g., British accent, sarcastic tone, fast-paced, witty, dry humor"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Pitch</label>
              <input type="range" min="0" max="10" value={pitch} onChange={(e) => setPitch(e.target.value)} className="w-full" />
              <div className="text-xs text-gray-500">{pitch}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Aggressiveness</label>
              <input type="range" min="0" max="10" value={aggressiveness} onChange={(e) => setAggressiveness(e.target.value)} className="w-full" />
              <div className="text-xs text-gray-500">{aggressiveness}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Mockery</label>
              <input type="range" min="0" max="10" value={mockery} onChange={(e) => setMockery(e.target.value)} className="w-full" />
              <div className="text-xs text-gray-500">{mockery}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Vulgarity</label>
              <input type="range" min="0" max="10" value={vulgarity} onChange={(e) => setVulgarity(e.target.value)} className="w-full" />
              <div className="text-xs text-gray-500">{vulgarity}</div>
            </div>
          </div>

          <div>
            <button type="submit" className="inline-flex items-center rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">
              Create Voice
            </button>
          </div>
        </form>
      </section>

      {/* Voice Cloning */}
      <section className="mt-8">
        <h2 className="text-lg font-medium text-gray-800">Voice Cloning</h2>
        <form onSubmit={onCloneVoice} className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div className="sm:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Audio sample (.wav or .mp3)</label>
            <input
              type="file"
              accept=".wav,.mp3,audio/wav,audio/mpeg"
              onChange={(e) => setCloneFile(e.target.files && e.target.files[0] ? e.target.files[0] : null)}
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-sm font-medium text-gray-700">Voice name</label>
            <input
              type="text"
              value={cloneName}
              onChange={(e) => setCloneName(e.target.value)}
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="e.g., My Clone"
            />
          </div>
          <div className="sm:col-span-1">
            <button
              type="submit"
              disabled={!cloneConsent || !cloneName.trim() || !cloneFile}
              className="inline-flex items-center rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50 w-full sm:w-auto"
            >
              Clone Voice
            </button>
          </div>
          <div className="sm:col-span-3">
            <ConsentNotice
              confirmed={cloneConsent}
              onChange={setCloneConsent}
              policyHref="#"
            />
          </div>
        </form>
      </section>

      {/* Voices grid */}
      <div className="mt-8">
        <h2 className="text-lg font-medium text-gray-800">Your Voices</h2>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {voices.length === 0 ? (
            <p className="col-span-full text-gray-600">No voices yet. Create or clone one above.</p>
          ) : (
            voices.map((v) => <CoachCard key={v.id} voice={v} />)
          )}
        </div>
      </div>
    </div>
  )
}
