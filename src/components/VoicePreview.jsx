import { useState } from 'react'

// VoicePreview component
// Props:
// - voice: a voice profile object with at least { id, name, type }
// Behavior:
// - Renders a text input and a Play Preview button
// - On click, logs a stubbed preview action (ready to be wired to real TTS/clone playback)
export default function VoicePreview({ voice }) {
  const [text, setText] = useState('')

  const onPlay = () => {
    // Placeholder for actual playback integration (e.g., ElevenLabs API)
    // eslint-disable-next-line no-console
    console.log('Previewing voice:', voice?.id, 'text:', text)
  }

  return (
    <div className="w-full max-w-xl rounded border border-gray-200 bg-white p-3 shadow-sm">
      <label className="block text-sm font-medium text-gray-700">Type text to hear the voice</label>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type text to hear the voice"
        className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <div className="mt-3">
        <button
          type="button"
          onClick={onPlay}
          className="inline-flex items-center rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          disabled={!voice?.id || !text.trim()}
          title={!voice?.id ? 'No voice selected' : ''}
        >
          Play Preview
        </button>
      </div>
    </div>
  )
}
