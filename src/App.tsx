import { useState, type SyntheticEvent, useEffect } from 'react'
import TodoItem from './TodoItem'

type Filter = 'all' | 'active' | 'completed'


interface Todo {
  id: number
  text: string
  completed: boolean
}

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })

  const [inputValue, setInputValue] = useState('')

  const [filter, setFilter] = useState<Filter>('all')


  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
      }, [todos])

    function getFilteredTodos() {
      switch (filter) {
        case 'active':
          return todos.filter((todo) => !todo.completed)
        case 'completed':
          return todos.filter((todo) => todo.completed)
        default:
          return todos
      }
    }



    function handleSubmit(e : SyntheticEvent) {
      e.preventDefault()

      if (!inputValue.trim()) return 

   

      const newTodo: Todo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
      }

      setTodos([...todos, newTodo])
      setInputValue('')
    }

    function toggleTodo(id: number) {
      setTodos(todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ))
    }

    function deleteTodo(id: number) {
      setTodos(todos.filter((todo) => todo.id !== id))
    }




    return (
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h1>Todo App</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new todo..."
          />
          <button type="submit">Add</button>
        </form>
        <div>
          <button onClick={() => setFilter('all')}>All</button>
          <button onClick={() => setFilter('active')}>Active</button>
          <button onClick={() => setFilter('completed')}>Completed</button>
        </div>
          <ul>
            {getFilteredTodos().map((todo) => (
              <TodoItem
                key={todo.id}
                id={todo.id}
                text={todo.text}
                completed={todo.completed}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))}
        </ul>


        
        
      </div>
    )
  }


export default App
