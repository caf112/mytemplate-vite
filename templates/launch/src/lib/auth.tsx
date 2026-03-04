import { z } from 'zod'

export const authFormConfig = {
  username: {
    label: 'Username',
    type: 'text',
  schema: z.string().min(1, { message: '必須項目です' }),
  },
  password: {
    label: 'Password',
    type: 'password',
    schema: z.string().min(6, { message: 'パスワードは6文字以上必要です' }),
  },
}

export const loginSchema = z.object({
  username: authFormConfig.username.schema,
  password: authFormConfig.password.schema,
})

export type LoginFormInputs = z.infer<typeof loginSchema>
