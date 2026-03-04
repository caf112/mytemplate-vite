export const paths = {
  landing: {
    path: '/',
  },

  auth: {
    login: {
      path: '/auth/login',
      getHref: (redirectTo?: string | null | undefined) =>
        `/auth/login${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ''}`,
    },
  },

} as const

export const imagePaths = {
  favicon: '/vite.svg',
} as const
