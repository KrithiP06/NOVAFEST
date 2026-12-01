
import { useEffect, useState } from 'react'

import {
  Asterisk,
  ArrowLeft,
  ArrowUpRight,
  Ticket,
  Users,
  Wallet,
  QrCode,
  Download,
  RefreshCw,
  CircleAlert,
  LoaderCircle,
  User,
} from 'lucide-react'

import { useAuth } from '../../hooks/useAuth'

import {
  registrationsApi,
  passesApi,
} from '../../services/api'

const buttonClass =
  'inline-flex items-center justify-center gap-2 border border-cream/25 px-4 py-3 font-mono text-xs uppercase transition-colors hover:border-lime hover:text-lime disabled:opacity-50'

function formatMoney(paise) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(paise / 100)
}

export default function StudentDashboard({ onBack }) {
  const { user } = useAuth()

  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [generating, setGenerating] = useState(null)
  const [pass, setPass] = useState(null)
  const [passError, setPassError] = useState('')

  useEffect(() => {
    let active = true

    registrationsApi.getMine()
      .then((result) => {
        if (active) {
          setRegistrations(result.registrations)
        }
      })
      .catch((error) => {
        if (active) setError(error.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [refreshKey])

  function refresh() {
    setLoading(true)
    setError('')
    setRefreshKey((previous) => previous + 1)
  }

  async function generatePass(registrationId) {
    if (generating) return

    setGenerating(registrationId)
    setPassError('')
    setPass(null)

    try {
      const result = await passesApi.generate(registrationId)
      setPass(result.pass)
    } catch (error) {
      setPassError(error.message)
    } finally {
      setGenerating(null)
    }
  }

  const confirmed = registrations.filter(
    (item) => item.status === 'confirmed'
  )

  const totalPaid = confirmed
    .filter((item) => item.paymentStatus === 'paid')
    .reduce((total, item) => total + item.fee, 0)

  const stats = [
    {
      label: 'Registrations',
      value: registrations.length,
      icon: Ticket,
      color: 'bg-lime',
    },
    {
      label: 'Team events',
      value: confirmed.filter(
        (item) => item.participationType === 'Team'
      ).length,
      icon: Users,
      color: 'bg-solar',
    },
    {
      label: 'Simulated payments',
      value: formatMoney(totalPaid),
      icon: Wallet,
      color: 'bg-cream',
    },
  ]

  return (
    <section className="min-h-screen bg-void py-10 text-cream sm:py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-10">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className={buttonClass}
          >
            <ArrowLeft size={16} />
            Back to festival
          </button>

          <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-lime">
            <Asterisk size={20} />
            Student command center
          </span>
        </div>

        <h1 className="font-display text-[clamp(3rem,9vw,7rem)] uppercase leading-none">
          Mission <span className="text-solar">Control.</span>
        </h1>

        <p className="mt-4 text-cream/60">
          Welcome back, {user?.fullName}.
          Manage your registrations and event passes.
        </p>

        {/* Student profile */}
        <div className="mt-8 flex flex-wrap items-center gap-5 border border-cream/20 p-5">
          <div className="flex size-16 items-center justify-center border border-lime/40 bg-lime/5 text-lime">
            <User size={32} />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="wrap-break-word text-xl font-bold">
              {user?.fullName}
            </h2>

            <p className="break-all text-sm text-cream/60">
              {user?.email}
            </p>

            <p className="mt-1 text-sm text-cream/60">
              {user?.college} / {user?.department}
            </p>
          </div>

          <span className="border border-lime/30 px-3 py-2 font-mono text-xs uppercase text-lime">
            Student account
          </span>
        </div>

        {/* Statistics */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <article
              key={label}
              className={`${color} p-6 text-void`}
            >
              <div className="mb-5 flex justify-between">
                <Icon size={24} />
                <ArrowUpRight size={22} />
              </div>

              <p className="font-display text-4xl sm:text-5xl">
                {loading ? '—' : error ? '—' : value}
              </p>

              <p className="mt-3 font-mono text-xs uppercase">
                {label}
              </p>
            </article>
          ))}
        </div>

        {/* Registration history */}
        <div className="mb-6 mt-14 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-4xl uppercase">
            Your <span className="text-lime">missions.</span>
          </h2>

          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className={buttonClass}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div role="status" className="flex items-center gap-3 border border-cream/20 p-8 text-lime">
            <LoaderCircle className="animate-spin" />
            Loading your registrations...
          </div>
        ) : error ? (
          <div role="alert" className="border border-solar/40 p-5 text-solar">
            {error}
          </div>
        ) : registrations.length === 0 ? (
          <div className="border border-dashed border-cream/20 p-10 text-center">
            <Ticket size={40} className="mx-auto mb-5 text-lime" />

            <h3 className="font-display text-3xl uppercase">
              No missions yet.
            </h3>

            <p className="mt-3 text-sm text-cream/60">
              Explore the festival and register for your first event.
            </p>

            <button
              type="button"
              onClick={onBack}
              className={`${buttonClass} mt-5`}
            >
              Explore festival
              <ArrowUpRight size={16} />
            </button>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {registrations.map((item) => (
              <article
                key={item.registrationId}
                className="min-w-0 border border-cream/20 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase text-nova">
                    {item.event?.category}
                  </span>

                  <span className={`font-mono text-xs uppercase ${
                    item.status === 'confirmed'
                      ? 'text-lime'
                      : 'text-solar'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl uppercase">
                  {item.event?.title || 'Event'}
                </h3>

                <p className="mt-2 break-all font-mono text-[10px] text-cream/50">
                  {item.registrationId}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-4 border-y border-cream/15 py-5 text-sm">
                  <div>
                    <p className="text-cream/50">Participation</p>
                    <p>{item.participationType}</p>
                  </div>

                  <div>
                    <p className="text-cream/50">Team size</p>
                    <p>{item.teamSize}</p>
                  </div>

                  <div>
                    <p className="text-cream/50">Entry fee</p>
                    <p>{formatMoney(item.fee)}</p>
                  </div>

                  <div>
                    <p className="text-cream/50">Payment</p>
                    <p className="uppercase text-lime">
                      {item.paymentStatus === 'paid'
                        ? 'Paid (Demo)'
                        : item.paymentStatus.replaceAll('_', ' ')}
                    </p>
                  </div>
                </div>

                {item.team && (
                  <details className="mt-4 border border-cream/15 p-4">
                    <summary className="cursor-pointer text-sm text-lime">
                      Team: {item.team.teamName}
                    </summary>

                    <p className="mt-3 text-sm">
                      Leader: {item.participant.fullName}
                    </p>

                    {item.team.members?.map((member, index) => (
                      <p
                        key={index}
                        className="mt-2 text-sm text-cream/70"
                      >
                        Member {index + 1}: {member.fullName}
                      </p>
                    ))}
                  </details>
                )}

                {item.status === 'confirmed' &&
                  ['paid', 'not_required'].includes(item.paymentStatus) && (
                    <button
                      type="button"
                      disabled={Boolean(generating)}
                      onClick={() => generatePass(item.registrationId)}
                      className="mt-5 flex w-full items-center justify-center gap-3 bg-lime px-4 py-4 font-mono text-xs font-bold uppercase text-void hover:bg-cream disabled:opacity-50"
                    >
                      {generating === item.registrationId
                        ? <LoaderCircle size={18} className="animate-spin" />
                        : <QrCode size={18} />}

                      {generating === item.registrationId
                        ? 'Generating pass...'
                        : 'Generate QR pass'}
                    </button>
                  )}
              </article>
            ))}
          </div>
        )}

        {passError && (
          <div role="alert" className="mt-5 flex items-center gap-3 border border-solar/40 p-4 text-solar">
            <CircleAlert size={20} />
            {passError}
          </div>
        )}

        {/* QR pass */}
        {pass && (
          <div className="mt-10 border border-lime/40 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-3xl uppercase text-lime">
                Your event pass
              </h2>

              <button
                type="button"
                onClick={() => setPass(null)}
                className={buttonClass}
              >
                Close pass
              </button>
            </div>

            <div className="mt-6 grid items-center gap-8 md:grid-cols-2">
              <div className="mx-auto w-full max-w-xs bg-white p-4">
                <img
                  src={pass.qrCode}
                  alt={`QR entry pass for ${pass.eventTitle}`}
                  className="w-full"
                />
              </div>

              <div className="min-w-0 space-y-4">
                <h3 className="font-display text-4xl uppercase">
                  {pass.eventTitle}
                </h3>

                <p className="text-sm text-cream/70">
                  Participant: {pass.participant?.fullName}
                </p>

                <p className="text-sm">
                  Team size: {pass.teamSize}
                </p>

                <p className="break-all font-mono text-xs text-cream/50">
                  {pass.passId}
                </p>

                <p className="text-sm text-cream/60">
                  Valid until: {new Date(pass.expiresAt).toLocaleString(
                    'en-IN',
                    { timeZone: 'Asia/Kolkata' }
                  )} IST
                </p>

                <a
                  href={pass.qrCode}
                  download={`NOVAFEST-${pass.passId}.png`}
                  className="inline-flex items-center gap-3 bg-lime px-5 py-4 font-mono text-xs font-bold uppercase text-void hover:bg-cream"
                >
                  <Download size={18} />
                  Download QR pass
                </a>

                <p className="text-xs leading-relaxed text-cream/50">
                  Present this QR code during event check-in.
                  Generating a new pass invalidates the previous QR code.
                  Do not share your pass publicly.
                </p>
              </div>
            </div>
          </div>
        )}

        <p className="mt-10 border-t border-cream/15 pt-5 font-mono text-xs uppercase tracking-widest text-cream/40">
          NOVAFEST 2026 / Student command center
        </p>
      </div>
    </section>
  )
}
