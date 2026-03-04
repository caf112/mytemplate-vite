import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { paths } from '@/config/paths'
import { QueryClient, useQueryClient } from '@tanstack/react-query'
import { useMemo } from 'react'

const convert = (queryClient: QueryClient) => (m: any) => {
  const { clientLoader, clientAction, default: Component, ...rest } = m
  return {
    ...rest,
    loader: clientLoader?.(queryClient),
    action: clientAction?.(queryClient),
    Component,
  }
}

const createAppRouter = (queryClient: QueryClient) =>
  createBrowserRouter([
    {
      path: paths.landing.path,
      lazy: () => import('./route/landing').then(convert(queryClient)),
    },
    {
      path: paths.auth.login.path,
      lazy: () => import('./route/auth/login').then(convert(queryClient)),
    },
    {
      path: '*',
      lazy: () => import('./route/not-found').then(convert(queryClient)),
    },
  ])

export const AppRouter = () => {
  const queryClient = useQueryClient()

  const router = useMemo(() => createAppRouter(queryClient), [queryClient])

  return <RouterProvider router={router} />
}
