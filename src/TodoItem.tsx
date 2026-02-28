interface TodoItemProps {
  id: number
  text: string
  completed: boolean
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

function TodoItem({ id, text, completed, onToggle, onDelete }: TodoItemProps) {
  return (
    <li
      onClick={() => onToggle(id)}
      style={{ textDecoration: completed ? 'line-through' : 'none', cursor: 'pointer' }}
    >
      <input
        type="checkbox"
        checked={completed}
        readOnly
      />
      {text}
      <button onClick={(e) => {
        e.stopPropagation()
        onDelete(id)
      }}>Delete</button>
    </li>
  )
}

export default TodoItem
