import { useState, useMemo } from 'react'
import useStore from '../store'

// Hardcoded AI suggestion tasks. Clicking one will add it directly to the To-Do list (projects slice in store).
const SUGGESTIONS = [
  'Finish that report',
  'Plan your workout',
  'Clean up workspace',
  'Review meeting notes',
  'Meal prep for the week',
  'Deep focus: 25 min sprint',
]

export default function Home() {
  const projects = useStore((s) => s.projects)
  const addProject = useStore((s) => s.addProject)
  const updateProject = useStore((s) => s.updateProject)
  const deleteProject = useStore((s) => s.deleteProject)
  const coaches = useStore((s) => s.coaches)
  const updateCoach = useStore((s) => s.updateCoach)

  const [selectedCoachId, setSelectedCoachId] = useState(coaches[0]?.id || '')
  const [newTask, setNewTask] = useState('')

  const selectedCoach = useMemo(
    () => coaches.find((c) => c.id === selectedCoachId),
    [coaches, selectedCoachId]
  )

  const handleAddSuggestion = (text) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    addProject({ id, name: text, status: 'active' })
  }

  const handleAddTask = () => {
    const text = newTask.trim()
    if (!text) return
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    addProject({ id, name: text, status: 'active' })
    setNewTask('')
  }

  const toggleTaskCompleted = (id, currentStatus) => {
    const next = currentStatus === 'completed' ? 'active' : 'completed'
    updateProject(id, { status: next })
  }

  const handleSliderChange = (key, value) => {
    if (!selectedCoach) return
    const current = selectedCoach.settings || {}
    updateCoach(selectedCoach.id, { settings: { ...current, [key]: value } })
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* Two-column layout with vertical divider that spans entire main area */}
      <div className="relative mt-4 grid grid-cols-[3fr_2fr] gap-6 min-h-[calc(100vh-4rem)]">

        {/* Left: To-Do List + Suggestions */}
        <div className="p-1 h-full overflow-y-auto pr-2">
          <h2 className="text-lg font-semibold text-gray-900">To-Do List</h2>
          {/* Input row with tick icon */}
          <div className="mt-3 flex items-center gap-3">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded border border-gray-300"></span>
            <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
              placeholder="Add a task..."
              className="flex-1 cursor-text bg-transparent px-0 py-2 text-sm focus:outline-none"
            />
            <button
              onClick={handleAddTask}
              aria-label="Add task"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-900 text-white text-lg leading-none hover:bg-black"
            >
              +
            </button>
          </div>

          {/* Simple list of current tasks (projects slice) */}
          <ul className="mt-4 space-y-2">
            {projects.length === 0 ? (
              <li className="text-sm text-gray-500">No tasks yet. Add one below.</li>
            ) : (
              projects.map((p) => (
                <li key={p.id} className="flex items-center justify-between rounded-md border border-gray-200 px-3 py-2">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleTaskCompleted(p.id, p.status)}
                      className={`inline-flex h-5 w-5 items-center justify-center rounded border ${p.status === 'completed' ? 'bg-gray-900 border-gray-900 text-white' : 'border-gray-300 text-transparent'}`}
                      aria-label="Toggle complete"
                    >
                      ✓
                    </button>
                    <span className={p.status === 'completed' ? 'text-gray-500 line-through' : 'text-gray-800'}>{p.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 capitalize">{p.status || 'active'}</span>
                    <button
                      onClick={() => deleteProject(p.id)}
                      aria-label="Delete task"
                      className="inline-flex h-6 w-6 items-center justify-center rounded hover:bg-gray-100 text-gray-500"
                    >
                      ×
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>

          {/* CTA appears after first task is added */}
          {projects.length > 0 && (
            <div className="mt-4">
              <button className="rounded-md bg-gray-900 px-4 py-2 text-sm text-white hover:bg-black">Lock in or get roasted</button>
            </div>
          )}

          {/* +Add row (moved further down) */}
          <div className="mt-10">
            <h3 className="text-sm font-medium text-gray-900">+Add</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.slice(0, 6).map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAddSuggestion(s)}
                  className="rounded-full px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm transition"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Coach Settings */}
        <div className="p-1 h-full pl-6 border-l border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Coach Settings</h2>
            <button className="inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 hover:bg-gray-50 shadow-sm">Design or Clone a Coach</button>
          </div>
          {/* Coach selector */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Coach</label>
            <select
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              value={selectedCoachId}
              onChange={(e) => setSelectedCoachId(e.target.value)}
            >
              {coaches.length === 0 && <option value="">No coaches available</option>}
              {coaches.map((c) => (
                <option key={c.id} value={c.id}>{c.name || 'Unnamed'} — {c.roastStyle || 'type'}</option>
              ))}
            </select>
          </div>

          {/* Tone Controls */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-900">Tone Controls</h3>
            <p className="text-xs text-gray-500">Adjust how your coach talks to you.</p>

            {/* Loudness */}
            <div className="mt-4">
              <label className="block text-xs font-medium text-gray-700 mb-1">Loudness</label>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Soft</span>
                <span>Loud</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={selectedCoach?.settings?.loudness ?? 50}
                onChange={(e) => handleSliderChange('loudness', Number(e.target.value))}
                className="w-full h-1 accent-gray-700"
                disabled={!selectedCoach}
              />
            </div>

            {/* Aggressiveness */}
            <div className="mt-4">
              <label className="block text-xs font-medium text-gray-700 mb-1">Aggressiveness</label>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Calm</span>
                <span>Intense</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={selectedCoach?.settings?.aggressiveness ?? 50}
                onChange={(e) => handleSliderChange('aggressiveness', Number(e.target.value))}
                className="w-full h-1 accent-gray-700"
                disabled={!selectedCoach}
              />
            </div>

            {/* Mockery */}
            <div className="mt-4">
              <label className="block text-xs font-medium text-gray-700 mb-1">Mockery</label>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Straightforward</span>
                <span>Mocking</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={selectedCoach?.settings?.mockery ?? 50}
                onChange={(e) => handleSliderChange('mockery', Number(e.target.value))}
                className="w-full h-1 accent-gray-700"
                disabled={!selectedCoach}
              />
            </div>

            {/* Vulgarity */}
            <div className="mt-4">
              <label className="block text-xs font-medium text-gray-700 mb-1">Vulgarity</label>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Clean</span>
                <span>Raw</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={selectedCoach?.settings?.vulgarity ?? 50}
                onChange={(e) => handleSliderChange('vulgarity', Number(e.target.value))}
                className="w-full h-1 accent-gray-700"
                disabled={!selectedCoach}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
