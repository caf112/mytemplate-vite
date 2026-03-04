import { useState } from 'react'
import { useTodos } from './hooks'
import { Button } from '../../components/Button'
import { TodoSchema } from './schema'
import styles from './TodoApp.module.css'

export const TodoApp = () => {
  const { data: todos = [], save } = useTodos()
  const [text, setText] = useState('')

  const handleAdd = () => {
    const result = TodoSchema.safeParse({ id: crypto.randomUUID(), title: text, done: false })
    if (!result.success) return alert(result.error.issues[0].message)
    save([...todos, result.data])
    setText('')
  }

  return (
    <div className={styles.container}>
      <div className={styles.inputGroup}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={styles.input}
          placeholder="新しいタスク..."
        />
        <Button onClick={handleAdd}>追加</Button>
      </div>
      <ul className={styles.todoList}>
        {todos.map((todo) => (
          <li key={todo.id} className={styles.todoItem}>
            <span>{todo.title}</span>
            <button onClick={() => save(todos.filter(t => t.id !== todo.id))}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  )
}