import { useState } from 'react'
import './App.css'

function SummaryCard({ totalTasks, completedTasks }) {
  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)

  return (
    <section className="panel summary-panel">
      <h2>Summary</h2>
      <p>
        <strong>{completedTasks}</strong> / <strong>{totalTasks}</strong> tasks
        completed
      </p>
      <div className="meter" aria-label="Completion progress">
        <span style={{ width: `${completionRate}%` }} />
      </div>
      <p className="muted">Completion rate: {completionRate}%</p>
    </section>
  )
}

function TaskItem({ task, onToggle }) {
  return (
    <li className="task-item">
      <label>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.done ? 'done' : ''}>{task.title}</span>
      </label>
    </li>
  )
}

function TaskList({ tasks, onToggle }) {
  return (
    <section className="panel">
      <h2>Task List</h2>
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} />
        ))}
      </ul>
    </section>
  )
}

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Set up React DevTools', done: true },
    { id: 2, title: 'Inspect props/state in Components tab', done: false },
    { id: 3, title: 'Fix broken state updates', done: false },
    { id: 4, title: 'Document debugging steps', done: true },
  ])

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.done).length

  const handleToggleTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    )
  }

  return (
    <main className="app">
      <h1>React Debugging Checkpoint</h1>
      <p className="subtitle">
        This app is used to inspect state and props with React Developer Tools.
      </p>

      <div className="layout">
        <SummaryCard totalTasks={totalTasks} completedTasks={completedTasks} />
        <TaskList tasks={tasks} onToggle={handleToggleTask} />
      </div>
    </main>
  )
}

export default App