import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './lib/queryClient'
import { TodoApp } from './features/todo/TodoApp'
import './App.css' 

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="appContainer">
        <div className="card">
          <h1 className="title">Minimal Todo</h1>
          <TodoApp />
        </div>
      </div>
    </QueryClientProvider>
  )
}

export default App