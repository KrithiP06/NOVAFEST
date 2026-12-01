
import { useEffect, useRef, useState } from 'react'
import {
  Asterisk,
  X,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  CircleAlert,
} from 'lucide-react'

import { useAuth } from '../../hooks/useAuth'

const initialForm = {
  fullName: '',
  email: '',
  password: '',
  phone: '',
  college: '',
  department: '',
  studyYear: '',
}

const inputClass =
  'w-full border border-cream/20 bg-void px-4 py-3 text-sm text-cream outline-none transition-colors placeholder:text-cream/30 focus:border-lime'

export default function AuthModal({
  initialMode = 'login',
  onClose,
  onSuccess,
}) {
  const { login, signup } = useAuth()

  const dialogRef = useRef(null)

  const [mode, setMode] = useState(initialMode)
  const [form, setForm] = useState(initialForm)
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const isSignup = mode === 'signup'

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement

    dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      previousFocus?.focus({ preventScroll: true })
    }
  }, [])

  function updateField(event) {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))

    setError('')
  }

  function changeMode(nextMode) {
    setMode(nextMode)
    setError('')
    setShowPassword(false)

    setForm((previous) => ({
      ...previous,
      password: '',
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting) return

    setError('')
    setSubmitting(true)

    try {
      const user = isSignup
        ? await signup(form)
        : await login({
            email: form.email,
            password: form.password,
          })

      onSuccess?.(user)
      onClose()
    } catch (error) {
      setError(
        error.details?.[0]?.message ||
        error.message ||
        'Authentication failed.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  function handleClose() {
    if (!submitting) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="auth-heading"
      onCancel={(event) => {
        event.preventDefault()
        handleClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose()
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto border border-lime/60 bg-void p-0 text-cream shadow-2xl backdrop:bg-black/85 backdrop:backdrop-blur-sm"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-cream/20 bg-void px-5 py-4">
        <div className="flex items-center gap-2">
          <Asterisk className="size-6 text-solar" />

          <span className="font-mono text-xs tracking-widest text-lime">
            IDENTITY TERMINAL
          </span>
        </div>

        <button
          type="button"
          onClick={handleClose}
          disabled={submitting}
          aria-label="Close authentication"
          className="p-2 transition-colors hover:text-solar disabled:opacity-40"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="p-5 sm:p-8">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-cream/50">
          Access protocol / 001
        </p>

        <h2
          id="auth-heading"
          className="font-display text-4xl uppercase sm:text-5xl"
        >
          {isSignup ? 'Join the' : 'Welcome'}{' '}
          <span className="text-solar">
            {isSignup ? 'Mission.' : 'Back.'}
          </span>
        </h2>

        <p className="mt-3 text-sm text-cream/60">
          {isSignup
            ? 'Create your student account and prepare for launch.'
            : 'Access your NOVAFEST account and dashboard.'}
        </p>

        <div className="my-6 grid grid-cols-2 border border-cream/20">
          {['login', 'signup'].map((item) => (
            <button
              key={item}
              type="button"
              disabled={submitting}
              aria-pressed={mode === item}
              onClick={() => changeMode(item)}
              className={`px-4 py-3 font-mono text-xs uppercase transition-colors ${
                mode === item
                  ? 'bg-lime text-void'
                  : 'text-cream/60 hover:text-cream'
              }`}
            >
              {item === 'login' ? 'Login' : 'Student signup'}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          {isSignup && (
            <label className="block">
              <span className="mb-2 block text-sm">
                Full name
              </span>

              <input
                className={inputClass}
                name="fullName"
                value={form.fullName}
                onChange={updateField}
                autoComplete="name"
                minLength={2}
                maxLength={80}
                required
              />
            </label>
          )}

          <label className="block">
            <span className="mb-2 block text-sm">
              Email address
            </span>

            <input
              className={inputClass}
              type="email"
              name="email"
              value={form.email}
              onChange={updateField}
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>

          <div>
            <label
              htmlFor="auth-password"
              className="mb-2 block text-sm"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="auth-password"
                className={`${inputClass} pr-12`}
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={updateField}
                autoComplete={
                  isSignup
                    ? 'new-password'
                    : 'current-password'
                }
                minLength={isSignup ? 8 : 1}
                maxLength={72}
                required
              />

              <button
                type="button"
                aria-label={
                  showPassword
                    ? 'Hide password'
                    : 'Show password'
                }
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-cream/60 hover:text-lime"
              >
                {showPassword
                  ? <EyeOff className="size-5" />
                  : <Eye className="size-5" />}
              </button>
            </div>

            {isSignup && (
              <p className="mt-2 text-xs text-cream/50">
                Use at least 8 characters.
              </p>
            )}
          </div>

          {isSignup && (
            <>
              <label className="block">
                <span className="mb-2 block text-sm">
                  Mobile number
                </span>

                <input
                  className={inputClass}
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={updateField}
                  autoComplete="tel-national"
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  required
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm">
                  College
                </span>

                <input
                  className={inputClass}
                  name="college"
                  value={form.college}
                  onChange={updateField}
                  minLength={2}
                  maxLength={150}
                  required
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm">
                    Department
                  </span>

                  <input
                    className={inputClass}
                    name="department"
                    value={form.department}
                    onChange={updateField}
                    minLength={2}
                    maxLength={100}
                    required
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm">
                    Study year
                  </span>

                  <select
                    className={inputClass}
                    name="studyYear"
                    value={form.studyYear}
                    onChange={updateField}
                    required
                  >
                    <option value="">Select year</option>
                    <option value="1">First year</option>
                    <option value="2">Second year</option>
                    <option value="3">Third year</option>
                    <option value="4">Fourth year</option>
                    <option value="5">Fifth year</option>
                    <option value="pg">Postgraduate</option>
                    <option value="other">Other</option>
                  </select>
                </label>
              </div>
            </>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 border border-solar/50 bg-solar/10 p-3 text-sm text-solar"
            >
              <CircleAlert className="size-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-between bg-lime px-5 py-4 font-mono text-sm font-bold uppercase text-void transition-colors hover:bg-cream disabled:opacity-50"
          >
            {submitting
              ? 'Authenticating...'
              : isSignup
                ? 'Create account'
                : 'Access account'}

            {submitting
              ? <LoaderCircle className="size-5 animate-spin" />
              : <ArrowRight className="size-5" />}
          </button>
        </form>

        <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-wider text-cream/40">
          NOVAFEST / Secure access terminal
        </p>
      </div>
    </dialog>
  )
}
