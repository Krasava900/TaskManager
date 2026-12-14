import { useTasks } from '../context/TaskContext'

function Stats() {
  const { tasks } = useTasks()
  const completed = tasks.filter((task) => task.completed).length
  const active = tasks.length - completed
  const favorites = tasks.filter((task) => task.favorite).length
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0
  const highPriority = tasks.filter((task) => task.priority === 'Высокий' && !task.completed).length

  return (
    <main className="page-container inner-page">
      <section className="inner-page-heading stats-intro">
        <div>
          <span className="eyebrow">НЕБОЛЬШОЙ ЧЕК-АП</span>
          <h1>Ваш прогресс<em>.</em></h1>
          <p className="page-lead">Посмотрите, сколько уже сделано и что ещё впереди.</p>
        </div>
        <div className="progress-seal">
          <div className="progress-ring" style={{ '--progress': `${progress}%` }}>
            <strong>{progress}<small>%</small></strong>
          </div>
          <span>выполнено</span>
        </div>
      </section>

      <section className="stats-grid" aria-label="Статистика задач">
        <article className="stat-card stat-total">
          <span className="stat-symbol">▤</span>
          <span className="eyebrow">ВСЕГО</span>
          <strong>{tasks.length}</strong>
          <p>задач в списке</p>
        </article>
        <article className="stat-card stat-active">
          <span className="stat-symbol">◷</span>
          <span className="eyebrow">В РАБОТЕ</span>
          <strong>{active}</strong>
          <p>ещё предстоит сделать</p>
        </article>
        <article className="stat-card stat-done">
          <span className="stat-symbol">✓</span>
          <span className="eyebrow">ГОТОВО</span>
          <strong>{completed}</strong>
          <p>задач завершено</p>
        </article>
        <article className="stat-card stat-favorite">
          <span className="stat-symbol">★</span>
          <span className="eyebrow">ИЗБРАННОЕ</span>
          <strong>{favorites}</strong>
          <p>задач под рукой</p>
        </article>
      </section>

      <section className="insight-panel panel">
        <div>
          <span className="eyebrow">СЛЕДУЮЩИЙ ШАГ</span>
          <h2>{highPriority ? 'Сначала разберитесь с важным.' : 'Продолжайте в своём ритме.'}</h2>
          <p>{highPriority
            ? `У вас ${highPriority} незавершённых задач с высоким приоритетом.`
            : 'Отмечайте выполненное и добавляйте новые задачи по мере необходимости.'}</p>
        </div>
        <span className="insight-mark" aria-hidden="true">✳</span>
      </section>
    </main>
  )
}

export default Stats
