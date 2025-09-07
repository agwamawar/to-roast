import useStore from '../store'

function PlanStatus() {
  const user = useStore((s) => s.user)
  const label = user?.plan === 'pro' ? 'Pro' : 'Upgrade'
  return (
    <button className="inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-800 hover:bg-gray-50 shadow-sm">
      {label}
    </button>
  )
}

function AccountButton() {
  const user = useStore((s) => s.user)
  const name = user?.name || 'Account'
  const avatar = user?.avatar
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <button aria-label="Account" className="inline-flex h-8 w-8 items-center justify-center rounded-full overflow-hidden">
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatar} alt="avatar" className="h-full w-full object-cover" />
      ) : (
        <span className="inline-flex h-full w-full items-center justify-center bg-gray-200 text-xs text-gray-700">{initials}</span>
      )}
    </button>
  )
}

export default function Topbar() {
  return (
    <header className="h-14 border-b bg-white flex items-center px-6">
      {/* Left spacer to offset the welcome text slightly left */}
      <div className="w-[140px]" />
      {/* Center welcome message */}
      <h2 className="flex-1 text-center text-lg font-semibold text-gray-700">Welcome, Victor... try not to quit this time</h2>
      {/* Right actions */}
      <div className="w-[180px] flex items-center justify-end gap-3">
        <PlanStatus />
        <AccountButton />
      </div>
    </header>
  )
}
