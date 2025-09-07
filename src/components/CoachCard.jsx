import { useState } from 'react'
import useStore from '../store'

// CoachCard now supports two modes:
// 1) Legacy image card: pass { src, alt }
// 2) Voice card: pass { voice } where voice has { id, name, type, description?, settings? }
export default function CoachCard({ src, alt, voice }) {
  const updateVoiceSettings = useStore((s) => s.updateVoiceSettings)

  const [editing, setEditing] = useState(false)
  const [localSettings, setLocalSettings] = useState(() => ({
    pitch: (() => {
      const p = voice?.settings?.pitch
      // Default to 1.0 if undefined; clamp to [0.5, 2.0]
      const v = typeof p === 'number' ? p : 1.0
      return Math.min(2.0, Math.max(0.5, v))
    })(),
    aggressiveness: voice?.settings?.aggressiveness ?? 5,
    mockery: voice?.settings?.mockery ?? 5,
    vulgarity: voice?.settings?.vulgarity ?? 3,
  }))

  const onPreview = () => {
    // Stub: In a real app, wire this to audio playback (cloneSampleUrl or TTS)
    // eslint-disable-next-line no-console
    console.log('Preview voice:', voice?.id, voice?.name)
  }

  const onSave = (e) => {
    e?.preventDefault?.()
    if (!voice?.id) return
    updateVoiceSettings(voice.id, {
      pitch: Number(localSettings.pitch),
      aggressiveness: Number(localSettings.aggressiveness),
      mockery: Number(localSettings.mockery),
      vulgarity: Number(localSettings.vulgarity),
    })
    setEditing(false)
  }

  // If voice is provided, render the voice card UI
  if (voice) {
    const typeLabel = voice.type === 'design' ? 'Design' : voice.type === 'clone' ? 'Clone' : 'Preset'
    const typeClass =
      voice.type === 'design'
        ? 'bg-indigo-100 text-indigo-700'
        : voice.type === 'clone'
        ? 'bg-green-100 text-green-700'
        : 'bg-gray-100 text-gray-700'

    return (
      <div className="card w-64 rounded border border-gray-200 p-3 shadow-sm bg-white">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900 truncate" title={voice.name}>{voice.name}</h3>
          <span className={`ml-2 inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${typeClass}`}>{typeLabel}</span>
        </div>
        {voice.description && (
          <p className="mt-2 text-xs text-gray-600 line-clamp-3" title={voice.description}>{voice.description}</p>
        )}

        <div className="mt-3 flex items-center gap-2">
          <button onClick={onPreview} className="text-xs rounded border border-gray-300 px-2 py-1 hover:bg-gray-50">Preview</button>
          {!editing ? (
            <button onClick={() => setEditing(true)} className="text-xs rounded border border-gray-300 px-2 py-1 hover:bg-gray-50">Edit</button>
          ) : (
            <button onClick={onSave} className="text-xs rounded bg-indigo-600 text-white px-2 py-1 hover:bg-indigo-700">Save</button>
          )}
        </div>

        {editing && (
          <form onSubmit={onSave} className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-gray-600">Pitch <span className="ml-1 text-[10px] text-gray-500">{localSettings.pitch.toFixed(1)}</span></label>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={localSettings.pitch}
                onChange={(e) => {
                  const value = Math.min(2.0, Math.max(0.5, parseFloat(e.target.value)))
                  setLocalSettings((s) => ({ ...s, pitch: value }))
                  if (voice?.id) updateVoiceSettings(voice.id, { pitch: value })
                }}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-600">Aggressiveness <span className="ml-1 text-[10px] text-gray-500">{localSettings.aggressiveness}</span></label>
              <input
                type="range"
                min="0"
                max="10"
                value={localSettings.aggressiveness}
                onChange={(e) => {
                  const value = Number(e.target.value)
                  setLocalSettings((s) => ({ ...s, aggressiveness: value }))
                  if (voice?.id) updateVoiceSettings(voice.id, { aggressiveness: value })
                }}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-600">Mockery <span className="ml-1 text-[10px] text-gray-500">{localSettings.mockery}</span></label>
              <input
                type="range"
                min="0"
                max="10"
                value={localSettings.mockery}
                onChange={(e) => {
                  const value = Number(e.target.value)
                  setLocalSettings((s) => ({ ...s, mockery: value }))
                  if (voice?.id) updateVoiceSettings(voice.id, { mockery: value })
                }}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-600">Vulgarity <span className="ml-1 text-[10px] text-gray-500">{localSettings.vulgarity}</span></label>
              <input
                type="range"
                min="0"
                max="10"
                value={localSettings.vulgarity}
                onChange={(e) => {
                  const value = Number(e.target.value)
                  setLocalSettings((s) => ({ ...s, vulgarity: value }))
                  if (voice?.id) updateVoiceSettings(voice.id, { vulgarity: value })
                }}
                className="w-full"
              />
            </div>
            <div className="col-span-2 flex items-center gap-2">
              <button type="submit" className="text-xs rounded bg-indigo-600 text-white px-2 py-1 hover:bg-indigo-700">Save</button>
              <button type="button" onClick={() => setEditing(false)} className="text-xs rounded border border-gray-300 px-2 py-1 hover:bg-gray-50">Close</button>
            </div>
          </form>
        )}
      </div>
    )
  }

  // Legacy image-only card
  return (
    <div className="card h-44 w-40 flex items-center justify-center overflow-hidden">
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  )
}
