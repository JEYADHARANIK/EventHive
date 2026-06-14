import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import Footer from './Footer'

function AppLayout() {
  return (
    <div className="min-h-screen text-slate-100">
      <Navbar />
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl gap-6 px-4 py-6 lg:px-6">
        <Sidebar />
        <main className="flex-1 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default AppLayout
