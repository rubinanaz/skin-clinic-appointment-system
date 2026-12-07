import {
  createContext,
  useContext,
  useState,
  type PropsWithChildren,
} from 'react'

interface AuthContextValue {
  isLoggedIn: boolean
  login: () => void
  logout: () => void
}

const AUTH_STORAGE_KEY = 'dermacare-admin-session'
const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: PropsWithChildren) {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => sessionStorage.getItem(AUTH_STORAGE_KEY) === 'true',
  )

  const login = () => {
    // This frontend-only flag is NOT secure. Real authentication will be built with the backend later.
    sessionStorage.setItem(AUTH_STORAGE_KEY, 'true')
    setIsLoggedIn(true)
  }

  const logout = () => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY)
    setIsLoggedIn(false)
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Context modules export both the provider and its consuming hook.
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.')
  }
  return context
}
