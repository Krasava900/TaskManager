import TaskItem from './TaskItem'

function TaskList({ tasks, emptyTitle = 'Здесь пока пусто', emptyText = 'Добавьте задачу, и она появится в этом списке.' }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-illustration" aria-hidden="true">✳</span>
        <h3>{emptyTitle}</h3>
        <p>{emptyText}</p>
      </div>
    )
  }

  return (
    <div className="task-list">
      {tasks.map((task) => <TaskItem key={task.id} task={task} />)}
    </div>
  )
}

export default TaskList
