import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Coaches from './pages/Coaches'
import { useEffect } from 'react'
import useStore from './store'

export default function App() {
  // Log Zustand store state on mount to verify integration
  useEffect(() => {
    const state = useStore.getState()
    console.log('Zustand store state:', state)
  }, [])
  return (
    <div className="h-screen w-screen overflow-hidden">
      <Sidebar />
      <div className="ml-64 h-full flex flex-col">
        <Topbar />
        <main className="flex-1 overflow-y-auto px-8 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/coaches" element={<Coaches />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
