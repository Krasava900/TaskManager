import TaskList from '../components/TaskList'
import { useTasks } from '../context/TaskContext'

function Favorites() {
  const { tasks } = useTasks()
  const favoriteTasks = tasks.filter((task) => task.favorite)
  const activeFavorites = favoriteTasks.filter((task) => !task.completed).length

  return (
    <main className="page-container inner-page">
      <section className="inner-page-heading">
        <div>
          <span className="eyebrow">ТОЛЬКО ВАЖНОЕ</span>
          <h1>Избранное<em>.</em></h1>
          <p className="page-lead">Задачи, которые вы отметили звёздочкой, собраны здесь.</p>
        </div>
        <div className="page-side-stat">
          <span className="large-star" aria-hidden="true">★</span>
          <strong>{favoriteTasks.length}</strong>
          <span>в избранном</span>
          <small>{activeFavorites} ещё впереди</small>
        </div>
      </section>

      <section className="tasks-section favorites-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ВАША ПОДБОРКА</span>
            <h2>Отмеченные задачи <span className="heading-count">{favoriteTasks.length}</span></h2>
          </div>
          <span className="favorites-tip">Нажмите ★, чтобы убрать задачу из подборки</span>
        </div>
        <TaskList
          tasks={favoriteTasks}
          emptyTitle="Избранное пока пусто"
          emptyText="Нажмите на звёздочку рядом с задачей, чтобы сохранить её здесь."
        />
      </section>
    </main>
  )
}

export default Favorites
