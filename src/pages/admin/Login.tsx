import { Eye, EyeOff, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Navigate, NavLink, useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Container from '../../components/ui/Container'
import { siteConfig } from '../../data/siteConfig'
import { useAuth } from '../../context/AuthContext'

interface LoginValues {
  email: string
  password: string
}

type LoginErrors = Partial<Record<keyof LoginValues, string>>

const initialValues: LoginValues = { email: '', password: '' }

function validate(values: LoginValues): LoginErrors {
  const errors: LoginErrors = {}
  const email = values.email.trim()
  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.password) {
    errors.password = 'Please enter your password.'
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }
  return errors
}

function Login() {
  const { isLoggedIn, login } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState<LoginValues>(initialValues)
  const [errors, setErrors] = useState<LoginErrors>({})
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  if (isLoggedIn) return <Navigate to="/admin" replace />

  const updateField = (field: keyof LoginValues, value: string) => {
    const updatedValues = { ...values, [field]: value }
    setValues(updatedValues)
    if (hasSubmitted) setErrors(validate(updatedValues))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setHasSubmitted(true)
    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setIsLoading(true)
    timerRef.current = setTimeout(() => {
      login()
      navigate('/admin', { replace: true })
    }, 650)
  }

  const inputClasses = (error?: string) =>
    `h-12 w-full rounded-xl border bg-white px-4 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-primary focus-visible:ring-2 focus-visible:ring-primary ${
      error ? 'border-danger' : 'border-line'
    }`

  return (
    <main className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-primary-light via-white to-primary-light py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-primary/10 blur-3xl"
      />
      <Container className="relative max-w-md">
        <section
          aria-labelledby="staff-login-heading"
          className="rounded-3xl border border-white/80 bg-white p-6 shadow-xl sm:p-9"
        >
          <NavLink
            to="/"
            aria-label="DermaCare home"
            className="mx-auto flex w-fit items-center gap-2.5 rounded-lg"
          >
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-white">
              <Sparkles aria-hidden="true" size={22} />
            </span>
            <span className="font-display text-lg font-bold text-navy">
              {siteConfig.name}
            </span>
          </NavLink>

          <div className="mt-8 text-center">
            <h1
              id="staff-login-heading"
              className="text-3xl font-bold text-ink"
            >
              Staff Login
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted">
              Sign in to manage clinic appointment requests.
            </p>
          </div>

          {hasSubmitted && Object.keys(errors).length > 0 && (
            <p role="alert" className="sr-only">
              Please correct the highlighted login fields.
            </p>
          )}

          <form noValidate className="mt-7 space-y-5" onSubmit={handleSubmit}>
            <fieldset disabled={isLoading} className="space-y-5">
              <legend className="sr-only">Staff account credentials</legend>
              <div>
                <label
                  htmlFor="admin-login-email"
                  className="mb-2 block text-sm font-medium text-ink"
                >
                  Email
                </label>
                <input
                  id="admin-login-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  required
                  value={values.email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'admin-login-email-error' : undefined
                  }
                  placeholder="staff@example.com"
                  className={inputClasses(errors.email)}
                  onChange={(event) => updateField('email', event.target.value)}
                />
                {errors.email && (
                  <p
                    id="admin-login-email-error"
                    className="mt-1.5 text-sm text-danger"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="admin-login-password"
                  className="mb-2 block text-sm font-medium text-ink"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={values.password}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? 'admin-login-password-error' : undefined
                    }
                    placeholder="Enter your password"
                    className={`${inputClasses(errors.password)} pr-12`}
                    onChange={(event) =>
                      updateField('password', event.target.value)
                    }
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" size={18} />
                    ) : (
                      <Eye aria-hidden="true" size={18} />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p
                    id="admin-login-password-error"
                    className="mt-1.5 text-sm text-danger"
                  >
                    {errors.password}
                  </p>
                )}
              </div>
            </fieldset>

            <Button
              type="submit"
              size="lg"
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <p className="mt-5 rounded-xl bg-surface px-4 py-3 text-center text-xs leading-5 text-muted">
            Demo access only. Any valid-looking email and password with at
            least 6 characters will work.
          </p>
        </section>
      </Container>
    </main>
  )
}

export default Login
