import { Link, useNavigate } from 'react-router-dom'
import { paths } from '@/config/paths'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { authFormConfig, loginSchema, type LoginFormInputs } from '@/lib/auth'
import { useLogin } from '@/hooks/useAuth'
import '@/App.css'

const LoginRoute = () => {
  const navigate = useNavigate()
  const login = useLogin()

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormInputs) => {
    await login(data)
    console.log('ログインデータ:', data)
    navigate(paths.landing.path)
  }

  return (
    <div className="auth">
      <div className="max-w-sm mx-auto mt-20 p-6 border rounded-md shadow-md">
      <h1 className="text-2xl font-bold mb-4">ログイン</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {Object.entries(authFormConfig).map(([key, field]) => (
          <div key={key}>
            <label className="block mb-1">{field.label}</label>
            <input
              type={field.type}
              {...register(key as keyof LoginFormInputs)}
              className="w-full p-2 border rounded"
            />
            {errors[key as keyof LoginFormInputs] && (
              <p className="text-red-500 text-sm">
                {errors[key as keyof LoginFormInputs]?.message}
              </p>
            )}
          </div>
        ))}
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          ログイン
        </button>
      </form>
    </div>
      
      <div>
        <Link to={paths.landing.path}>ログインせずにトップ画面へ</Link>
      </div>
    </div>
  )
}

export default LoginRoute
