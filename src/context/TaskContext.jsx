import { createContext, useContext, useEffect, useState } from 'react'

const TaskContext = createContext(null)
const STORAGE_KEY = 'taskmanager-tasks'

function loadTasks() {
  try {
    // Поддерживаем и старый ключ из исходного проекта, чтобы не потерять данные.
    const saved = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem('tasks')
    if (!saved) return []

    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed)) return []

    return parsed
      .filter((task) => task && typeof task === 'object')
      .map((task, index) => ({
        id: task.id ?? `restored-${index}`,
        title: typeof task.title === 'string' ? task.title : '',
        priority: ['Низкий', 'Средний', 'Высокий'].includes(task.priority)
          ? task.priority
          : 'Средний',
        completed: Boolean(task.completed),
        favorite: Boolean(task.favorite),
      }))
      .filter((task) => task.title.trim().length > 0)
  } catch (error) {
    console.error('Не удалось загрузить список задач:', error)
    return []
  }
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
      // Оставляем старый ключ синхронизированным для совместимости с исходной версией.
      localStorage.setItem('tasks', JSON.stringify(tasks))
    } catch (error) {
      console.error('Не удалось сохранить список задач:', error)
    }
  }, [tasks])

  function addTask(title, priority) {
    const cleanTitle = title.trim()
    if (!cleanTitle) return

    const newTask = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: cleanTitle,
      priority,
      completed: false,
      favorite: false,
    }

    setTasks((currentTasks) => [newTask, ...currentTasks])
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  function toggleTask(id) {
    setTasks((currentTasks) => currentTasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    ))
  }

  function updateTask(id, newTitle) {
    const cleanTitle = newTitle.trim()
    if (!cleanTitle) return

    setTasks((currentTasks) => currentTasks.map((task) =>
      task.id === id ? { ...task, title: cleanTitle } : task,
    ))
  }

  function toggleFavorite(id) {
    setTasks((currentTasks) => currentTasks.map((task) =>
      task.id === id ? { ...task, favorite: !task.favorite } : task,
    ))
  }

  const value = { tasks, addTask, deleteTask, toggleTask, updateTask, toggleFavorite }

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTasks должен использоваться внутри TaskProvider')
  }
  return context
}
