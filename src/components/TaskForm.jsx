import { useState } from 'react'
import { useTasks } from '../context/TaskContext'

function TaskForm() {
  const { addTask } = useTasks()
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Средний')

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim()) return
    addTask(title, priority)
    setTitle('')
    setPriority('Средний')
  }

  return (
    <form className="task-form panel" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <span className="eyebrow">НОВАЯ ЗАПИСЬ</span>
          <h2>Что нужно сделать?</h2>
        </div>
        <span className="form-spark" aria-hidden="true">✳</span>
      </div>
      <div className="form-controls">
        <label className="field task-title-field">
          <span className="visually-hidden">Название задачи</span>
          <input
            type="text"
            placeholder="Например, подготовить презентацию…"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={140}
            aria-label="Название новой задачи"
          />
        </label>
        <label className="field priority-field">
          <span className="visually-hidden">Приоритет задачи</span>
          <select value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="Низкий">Низкий приоритет</option>
            <option value="Средний">Средний приоритет</option>
            <option value="Высокий">Высокий приоритет</option>
          </select>
        </label>
        <button className="button button-primary add-button" type="submit" disabled={!title.trim()}>
          <span aria-hidden="true">＋</span> Добавить
        </button>
      </div>
      <p className="form-hint">Коротко сформулируйте задачу — остальное можно изменить позже.</p>
    </form>
  )
}

export default TaskForm
