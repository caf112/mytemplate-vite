import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { TodoSchema, type Todo } from './schema'
import z from 'zod'

const STORAGE_KEY = 'minimal-todo-data'

export const useTodos = () => {
  const queryClient = useQueryClient()

  // 取得
  const query = useQuery({
    queryKey: ['todos'],
    queryFn: () => {
      const data = localStorage.getItem(STORAGE_KEY)
      const parsed = data ? JSON.parse(data) : []
      return z.array(TodoSchema).parse(parsed)
    },
  })

  // 更新
  const mutation = useMutation({
    mutationFn: async (newTodos: Todo[]) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newTodos))
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  })

  return { ...query, save: mutation.mutate }
}