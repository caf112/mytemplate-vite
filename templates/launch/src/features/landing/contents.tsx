import reactLogo from '@/assets/react.svg'
import '@/App.css'
import { useAuth, useSignOut } from '@/hooks/useAuth'
import { Link } from 'react-router-dom'
import { imagePaths, paths } from '@/config/paths'

export const LandingRoute = () => {
  const { data } = useAuth()
  const signout = useSignOut()
  // const navigate = useNavigate()

  // const handleMyPage = () => {
  //   navigate(paths.mypage.profile.getHref())
  // }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={imagePaths.favicon} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        {data ? (
          <div>
            <h2>ようこそ、{data.username}さん</h2>
            <button
              onClick={signout}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              サインアウト
            </button>
          </div>
        ) : (
          <h2>
            <Link to={paths.auth.login.getHref()}>ログイン</Link>してください
          </h2>
        )}
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}
