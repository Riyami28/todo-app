import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    setTodos([...todos, { id: Date.now(), text, done: false }])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.done))
  }

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.done
    if (filter === 'completed') return t.done
    return true
  })

  const total = todos.length
  const completed = todos.filter(t => t.done).length
  const remaining = total - completed

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-inner">
          <div className="brand">
            <span className="logo">✓</span>
            <span className="brand-name">TaskFlow</span>
          </div>
          <ul className="nav-links">
            <li><a href="#home" className="active">Home</a></li>
            <li><a href="#tasks">Tasks</a></li>
          </ul>
        </div>
      </nav>

      <header className="header">
        <h1>Stay organized, stay productive</h1>
        <p>A simple todo list to keep your day on track.</p>
        <div className="stats">
          <div className="stat">
            <span className="stat-num">{total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-num">{remaining}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat">
            <span className="stat-num">{completed}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="card">
          <form onSubmit={addTodo} className="input-row">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What needs to be done?"
              autoFocus
            />
            <button type="submit">Add</button>
          </form>

          <ul className="list">
            {filtered.map(todo => (
              <li key={todo.id} className={todo.done ? 'done' : ''}>
                <label>
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span>{todo.text}</span>
                </label>
                <button className="delete" onClick={() => deleteTodo(todo.id)}>×</button>
              </li>
            ))}
            {filtered.length === 0 && <li className="empty">No todos yet — add one above</li>}
          </ul>

          <div className="card-footer">
            <span>{remaining} item{remaining !== 1 ? 's' : ''} left</span>
            <div className="filters">
              {['all', 'active', 'completed'].map(f => (
                <button
                  key={f}
                  className={filter === f ? 'active' : ''}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <button className="clear" onClick={clearCompleted}>Clear completed</button>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="brand">
            <span className="logo">✓</span>
            <span className="brand-name">TaskFlow</span>
          </div>
          <p className="footer-tagline">Organize your life, one task at a time.</p>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} TaskFlow · Built with React + Vite</p>
        </div>
      </footer>
    </div>
  )
}

export default App
