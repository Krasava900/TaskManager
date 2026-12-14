import { useMemo, useState } from 'react'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import { useTasks } from '../context/TaskContext'

const filters = [
  { id: 'all', label: 'Все задачи' },
  { id: 'active', label: 'В работе' },
  { id: 'completed', label: 'Готово' },
]

function Home() {
  const { tasks } = useTasks()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const activeCount = tasks.filter((task) => !task.completed).length
  const completedCount = tasks.length - activeCount

  const filteredTasks = useMemo(() => tasks.filter((task) => {
    const matchesStatus = filter === 'all'
      || (filter === 'active' && !task.completed)
      || (filter === 'completed' && task.completed)
    const matchesSearch = task.title.toLocaleLowerCase('ru').includes(search.trim().toLocaleLowerCase('ru'))
    return matchesStatus && matchesSearch
  }), [tasks, filter, search])

  return (
    <main className="page-container">
      <section className="welcome-row">
        <div>
          <span className="eyebrow">ВАШ ЛИЧНЫЙ ОРГАНАЙЗЕР</span>
          <h1>Порядок начинается<br /><em>с малого.</em></h1>
          <p className="page-lead">Соберите мысли в список и двигайтесь к важному в своём темпе.</p>
        </div>
        <div className="daily-note">
          <span className="note-mark" aria-hidden="true">✳</span>
          <span className="eyebrow">НА СЕГОДНЯ</span>
          <strong>{activeCount}</strong>
          <span>{activeCount === 1 ? 'задача ждёт' : 'задач ждут'} своего часа</span>
          <div className="note-progress"><span style={{ width: `${tasks.length ? (completedCount / tasks.length) * 100 : 0}%` }} /></div>
          <small>{completedCount} из {tasks.length} выполнено</small>
        </div>
      </section>

      <TaskForm />

      <section className="tasks-section" aria-labelledby="tasks-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ВАШ СПИСОК</span>
            <h2 id="tasks-heading">Задачи <span className="heading-count">{tasks.length}</span></h2>
          </div>
          <div className="completion-caption"><span className="completion-dot" /> {activeCount} в процессе · {completedCount} готово</div>
        </div>

        <div className="task-toolbar">
          <label className="search-box">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Найти задачу по названию…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Поиск задач по названию"
            />
            {search && <button type="button" className="clear-search" onClick={() => setSearch('')} aria-label="Очистить поиск">×</button>}
          </label>
          <div className="filter-tabs" role="group" aria-label="Фильтр задач">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={filter === item.id ? 'filter-tab active' : 'filter-tab'}
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
              >
                {item.label}
                {item.id === 'all' && <span>{tasks.length}</span>}
              </button>
            ))}
          </div>
        </div>

        <TaskList
          tasks={filteredTasks}
          emptyTitle={search ? 'Ничего не нашлось' : 'Список пока свободен'}
          emptyText={search ? 'Попробуйте изменить поисковый запрос.' : 'Добавьте первую задачу выше — и начните разгружать голову.'}
        />
      </section>
    </main>
  )
}

export default Home
