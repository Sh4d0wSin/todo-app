import { useState, type SyntheticEvent } from 'react'


interface Todo {
  id: number
  text: string
  completed: boolean
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [inputValue, setInputValue] = useState('')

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
      <div>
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

        <ul>
          {todos.map((todo) => (
            <li
              key={todo.id}
              onClick={() => toggleTodo(todo.id)}
              style={{ textDecoration: todo.completed ? 'line-through' : 'none', cursor: 'pointer' }}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                readOnly
              />
              {todo.text}
              <button onClick={(e) => {
                e.stopPropagation()
                deleteTodo(todo.id)
              }}>Delete</button>
            </li>

          ))}
        </ul>
      </div>
    )
  }


export default App
