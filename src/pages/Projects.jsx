import { useState } from 'react'
import useStore from '../store'

export default function Projects() {
  const projects = useStore((s) => s.projects)
  const addProject = useStore((s) => s.addProject)
  const updateProject = useStore((s) => s.updateProject)

  const [name, setName] = useState('')
  const [deadline, setDeadline] = useState('') // yyyy-mm-dd

  const onSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`
    addProject({
      id,
      name: name.trim(),
      status: 'active',
      deadline: deadline ? new Date(deadline) : undefined,
    })
    setName('')
    setDeadline('')
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-xl font-semibold text-gray-900">Projects</h1>

      {/* Create project form */}
      <form onSubmit={onSubmit} className="mt-4 flex flex-col sm:flex-row gap-3 items-start sm:items-end">
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="New project name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Deadline (optional)</label>
          <input
            type="date"
            className="mt-1 rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
        >
          Add Project
        </button>
      </form>

      {/* Projects list */}
      <div className="mt-6 space-y-3">
        {projects.length === 0 ? (
          <p className="text-gray-600">No projects yet. Create your first one above.</p>
        ) : (
          projects.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded border border-gray-200 bg-white px-4 py-3">
              <div>
                <div className="font-medium text-gray-900">{p.name}</div>
                <div className="text-sm text-gray-600">Status: {p.status}</div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => updateProject(p.id, { status: 'completed' })}
                  className="rounded bg-emerald-600 px-3 py-1.5 text-sm text-white hover:bg-emerald-700"
                >
                  Mark Completed
                </button>
                <button
                  onClick={() => updateProject(p.id, { status: 'failed' })}
                  className="rounded bg-rose-600 px-3 py-1.5 text-sm text-white hover:bg-rose-700"
                >
                  Mark Failed
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
