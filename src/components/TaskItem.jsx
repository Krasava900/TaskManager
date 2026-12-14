import { useEffect, useRef, useState } from 'react'
import { useTasks } from '../context/TaskContext'

const priorityClass = {
  Низкий: 'priority-low',
  Средний: 'priority-medium',
  Высокий: 'priority-high',
}

function TaskItem({ task }) {
  const { deleteTask, toggleTask, updateTask, toggleFavorite } = useTasks()
  const [isEditing, setIsEditing] = useState(false)
  const [newTitle, setNewTitle] = useState(task.title)
  const editInputRef = useRef(null)

  useEffect(() => {
    if (isEditing) editInputRef.current?.focus()
  }, [isEditing])

  function startEditing() {
    setNewTitle(task.title)
    setIsEditing(true)
  }

  function handleSave() {
    if (!newTitle.trim()) return
    updateTask(task.id, newTitle)
    setIsEditing(false)
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') handleSave()
    if (event.key === 'Escape') {
      setNewTitle(task.title)
      setIsEditing(false)
    }
  }

  return (
    <article className={`task-card ${task.completed ? 'is-completed' : ''} ${task.favorite ? 'is-favorite' : ''}`}>
      <button
        type="button"
        className={`completion-toggle ${task.completed ? 'checked' : ''}`}
        onClick={() => toggleTask(task.id)}
        aria-label={task.completed ? 'Вернуть задачу в активные' : 'Отметить задачу выполненной'}
        title={task.completed ? 'Вернуть в активные' : 'Отметить выполненной'}
      >
        {task.completed ? '✓' : ''}
      </button>

      <div className="task-content">
        {isEditing ? (
          <div className="edit-row">
            <input
              ref={editInputRef}
              className="edit-input"
              value={newTitle}
              onChange={(event) => setNewTitle(event.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={140}
              aria-label="Изменить название задачи"
            />
            <button type="button" className="button button-small button-primary" onClick={handleSave} disabled={!newTitle.trim()}>
              Сохранить
            </button>
            <button
              type="button"
              className="button button-small button-quiet"
              onClick={() => { setNewTitle(task.title); setIsEditing(false) }}
            >
              Отмена
            </button>
          </div>
        ) : (
          <>
            <h3 className="task-title">{task.title}</h3>
            <div className="task-labels">
              <span className={`priority-badge ${priorityClass[task.priority] || 'priority-medium'}`}>
                <span className="priority-dot" />
                {task.priority || 'Средний'} приоритет
              </span>
              <span className={`task-state ${task.completed ? 'state-done' : 'state-open'}`}>
                {task.completed ? 'Выполнено' : 'В работе'}
              </span>
            </div>
          </>
        )}
      </div>

      {!isEditing && (
        <div className="task-actions">
          <button
            type="button"
            className={`icon-button favorite-button ${task.favorite ? 'selected' : ''}`}
            onClick={() => toggleFavorite(task.id)}
            aria-label={task.favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            title={task.favorite ? 'Убрать из избранного' : 'В избранное'}
          >
            {task.favorite ? '★' : '☆'}
          </button>
          <button type="button" className="icon-button edit-button" onClick={startEditing} aria-label="Редактировать задачу" title="Редактировать">
            ↗
          </button>
          <button type="button" className="icon-button delete-button" onClick={() => deleteTask(task.id)} aria-label="Удалить задачу" title="Удалить">
            ×
          </button>
        </div>
      )}
    </article>
  )
}

export default TaskItem
