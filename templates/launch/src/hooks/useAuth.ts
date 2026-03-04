import { useQuery, useQueryClient } from '@tanstack/react-query'
import { paths } from '@/config/paths'

const fetchUser = async () => {
  const user = localStorage.getItem('user')
  if (!user) throw new Error('未ログイン')
  return JSON.parse(user)
}

export const useAuth = () => {
  return useQuery({
    queryKey: ['auth'],
    queryFn: fetchUser,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export const useLogin = () => {
  const queryClient = useQueryClient()

  const handleLogin = async (data: { username: string; password: string }) => {
    localStorage.setItem('user', JSON.stringify({ username: data.username }))
    queryClient.invalidateQueries({ queryKey: ['auth'] })
  }

  return handleLogin
}

export const useSignOut = () => {
  const queryClient = useQueryClient()
  const signOut = () => {
    localStorage.removeItem('user')
    queryClient.invalidateQueries({ queryKey: ['auth'] })
    window.location.href = paths.auth.login.path
  }
  return signOut
}
