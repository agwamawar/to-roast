import { NavLink } from 'react-router-dom'

const IconHome = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>
)
const IconFolder = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}><path d="M3 6h6l2 3h10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
)
const IconUsers = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}><path d="M16 11a4 4 0 1 0-8 0"/><path d="M3 21a7 7 0 0 1 18 0"/></svg>
)
const IconSearch = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}><circle cx="11" cy="11" r="7"/><path d="M21 21l-3.8-3.8"/></svg>
)

const historyItems = [
  { key: 'FB', label: 'Facebook' },
  { key: 'TW', label: 'Twitter' },
  { key: 'DB', label: 'Dribbble' },
  { key: 'BE', label: 'Behance' },
]

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 border-r bg-white px-4 py-4 flex flex-col">
      <div className="flex items-center gap-3 px-2 py-2">
        <div className="h-9 w-9 rounded-lg bg-brand-600 flex items-center justify-center text-white text-lg">🔥</div>
        <div>
          <div className="font-semibold leading-tight">To-Roast</div>
          <div className="text-xs text-gray-500 -mt-0.5">App</div>
        </div>
      </div>

      <nav className="mt-6 flex flex-col gap-1">
        <NavLink to="/" end className={({isActive}) => `sidebar-link ${isActive ? 'sidebar-link-active' : 'text-gray-700'}`}>
          <IconHome className="h-5 w-5" />
          <span>Home</span>
        </NavLink>
        <NavLink to="/projects" className={({isActive}) => `sidebar-link ${isActive ? 'sidebar-link-active' : 'text-gray-700'}`}>
          <IconFolder className="h-5 w-5" />
          <span>Projects</span>
        </NavLink>
        <NavLink to="/coaches" className={({isActive}) => `sidebar-link ${isActive ? 'sidebar-link-active' : 'text-gray-700'}`}>
          <IconUsers className="h-5 w-5" />
          <span>Coaches</span>
        </NavLink>
      </nav>

      <div className="mt-8">
        <div className="px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">History</div>
        <div className="mt-3 flex flex-col gap-2">
          {historyItems.map((it) => (
            <button key={it.key} className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700">
              <span className="text-[10px] font-semibold h-6 w-6 rounded bg-gray-200 flex items-center justify-center">{it.key}</span>
              <span className="text-sm">{it.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto">
        <div className="relative">
          <IconSearch className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input placeholder="Search" className="w-full pl-10 pr-3 py-2 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500" />
        </div>
      </div>
    </aside>
  )
}
