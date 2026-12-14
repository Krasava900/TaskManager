import { NavLink } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'

function Navbar() {
  const { tasks } = useTasks()
  const favoriteCount = tasks.filter((task) => task.favorite).length

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <NavLink to="/" className="brand" aria-label="Листок — главная">
          <span className="brand-mark" aria-hidden="true">л.</span>
          <span className="brand-name">листок<span> / задачи</span></span>
        </NavLink>

        <nav className="main-nav" aria-label="Основная навигация">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Все задачи
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Избранное
            <span className="nav-count">{favoriteCount}</span>
          </NavLink>
          <NavLink to="/stats" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Обзор
          </NavLink>
        </nav>

        <div className="topbar-note">
          <span className="status-dot" />
          Ваше пространство
        </div>
      </div>
    </header>
  )
}

export default Navbar
