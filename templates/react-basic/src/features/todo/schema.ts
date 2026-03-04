import { z } from 'zod'

export const TodoSchema = z.object({
  id: z.string(),
  title: z.string().min(1, '何か入力してね！').max(20, '短めにね！'),
  done: z.boolean().default(false),
})

export type Todo = z.infer<typeof TodoSchema>