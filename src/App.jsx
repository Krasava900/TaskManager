import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Favorites from './pages/Favorites'
import Stats from './pages/Stats'
import { TaskProvider } from './context/TaskContext'

function App() {
  return (
    <TaskProvider>
      <div className="app-shell">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <footer className="site-footer">
          <span>ЛИСТОК</span>
          <span>Меньше хаоса — больше сделанного.</span>
        </footer>
      </div>
    </TaskProvider>
  )
}

export default App
