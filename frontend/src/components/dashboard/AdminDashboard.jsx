
import { useEffect, useState } from 'react'

import {
  Asterisk,
  ArrowLeft,
  LayoutDashboard,
  Users,
  CalendarDays,
  Ticket,
  MessageSquare,
  QrCode,
  RefreshCw,
  LoaderCircle,
  LogOut,
} from 'lucide-react'

import { useAuth } from '../../hooks/useAuth'
import { useEvents } from '../../hooks/useEvents'

import {
  adminApi,
  eventsApi,
  contactApi,
  passesApi,
} from '../../services/api'

const tabs = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'registrations', label: 'Registrations', icon: Ticket },
  { id: 'enquiries', label: 'Enquiries', icon: MessageSquare },
  { id: 'passes', label: 'QR check-in', icon: QrCode },
]

const loaders = {
  overview: adminApi.dashboard,
  students: adminApi.students,
  events: adminApi.events,
  registrations: adminApi.registrations,
  enquiries: contactApi.getAll,
  passes: adminApi.passes,
}

const buttonClass =
  'inline-flex items-center justify-center gap-2 border border-cream/25 px-4 py-3 font-mono text-xs uppercase hover:border-lime hover:text-lime disabled:opacity-50'

const selectClass =
  'border border-cream/25 bg-void px-3 py-2 text-sm text-cream outline-none focus:border-lime disabled:opacity-50'

function money(value) {
  return `₹${(Number(value || 0) / 100).toLocaleString('en-IN')}`
}

function formatDate(value) {
  return value
    ? new Date(value).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
      })
    : '—'
}

function DataTable({ headers, rows }) {
  if (!rows.length) {
    return (
      <div className="border border-dashed border-cream/20 p-10 text-center text-cream/60">
        No records found.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto border border-cream/20">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-cream/20 bg-cream/5">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="whitespace-nowrap px-4 py-4 font-mono text-xs uppercase text-lime"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className="border-b border-cream/10 align-top hover:bg-cream/5"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="min-w-24 px-4 py-4"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function AdminDashboard({ onBack }) {
  const { user, logout } = useAuth()
  const { refreshEvents } = useEvents()

  const [tab, setTab] = useState('overview')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [busy, setBusy] = useState(false)
  const [token, setToken] = useState('')

  useEffect(() => {
    let active = true

    loaders[tab]()
      .then((result) => {
        if (active) setData(result)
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
  }, [tab, refreshKey])

  function refresh() {
    setLoading(true)
    setError('')
    setRefreshKey((previous) => previous + 1)
  }

  function changeTab(nextTab) {
    if (busy || nextTab === tab) return

    setData(null)
    setLoading(true)
    setError('')
    setNotice('')
    setTab(nextTab)
  }

  async function updateEvent(eventId, status) {
    if (busy) return

    setBusy(true)
    setError('')
    setNotice('')

    try {
      await eventsApi.updateStatus(eventId, status)
      setNotice('Event status updated successfully.')
      refresh()
      refreshEvents()
    } catch (error) {
      setError(error.message)
    } finally {
      setBusy(false)
    }
  }

  async function updateEnquiry(enquiryId, status) {
    if (busy) return

    setBusy(true)
    setError('')
    setNotice('')

    try {
      await contactApi.updateStatus(enquiryId, status)
      setNotice('Enquiry status updated successfully.')
      refresh()
    } catch (error) {
      setError(error.message)
    } finally {
      setBusy(false)
    }
  }

  async function checkIn(event) {
    event.preventDefault()

    if (busy) return

    setBusy(true)
    setError('')
    setNotice('')

    try {
      const result = await passesApi.checkIn(token.trim())

      setNotice(
        result.message || 'Pass validated. Check-in successful.'
      )

      setToken('')
      refresh()
    } catch (error) {
      setError(error.message)
    } finally {
      setBusy(false)
    }
  }

  function renderOverview() {
    const stats = data?.stats || {}

    const cards = [
      ['Students', stats.totalStudents],
      ['Total events', stats.totalEvents],
      ['Open events', stats.openEvents],
      ['Registrations', stats.totalRegistrations],
      ['Confirmed', stats.confirmedRegistrations],
      ['Teams', stats.totalTeams],
      ['Demo revenue', money(stats.totalRevenue)],
      ['Enquiries', stats.totalEnquiries],
      ['Pending enquiries', stats.pendingEnquiries],
      ['QR passes', stats.totalPasses],
      ['Check-ins', stats.totalCheckIns],
    ]

    return (
      <>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
          {cards.map(([label, value], index) => (
            <article
              key={label}
              className={`p-5 text-void ${
                ['bg-lime', 'bg-solar', 'bg-cream'][index % 3]
              }`}
            >
              <p className="font-display text-3xl sm:text-4xl">
                {value ?? 0}
              </p>

              <p className="mt-3 font-mono text-xs uppercase">
                {label}
              </p>
            </article>
          ))}
        </div>

        <h3 className="mb-4 mt-10 font-display text-3xl uppercase">
          Recent registrations
        </h3>

        <DataTable
          headers={['Participant', 'Event', 'Status', 'Fee']}
          rows={(data?.recentRegistrations || []).map((item) => [
            item.participant?.fullName,
            item.event?.title,
            item.status,
            money(item.fee),
          ])}
        />
      </>
    )
  }

  function renderContent() {
    if (loading) {
      return (
        <div role="status" className="flex items-center gap-3 p-8 text-lime">
          <LoaderCircle className="animate-spin" />
          Loading records...
        </div>
      )
    }

    if (!data) return null

    switch (tab) {
      case 'overview':
        return renderOverview()

      case 'students':
        return (
          <DataTable
            headers={[
              'Name',
              'Email',
              'Phone',
              'College',
              'Department',
              'Year',
            ]}
            rows={(data.students || []).map((item) => [
              item.fullName,
              item.email,
              item.phone,
              item.college,
              item.department,
              item.studyYear,
            ])}
          />
        )

      case 'events':
        return (
          <DataTable
            headers={[
              'Event',
              'Category',
              'Capacity',
              'Registered',
              'Fee',
              'Status',
            ]}
            rows={(data.events || []).map((item) => [
              item.title,
              item.category,
              item.capacity,
              item.registered,
              money(item.fee),
              <select
                aria-label={`Status for ${item.title}`}
                className={selectClass}
                value={item.status}
                disabled={busy}
                onChange={(event) =>
                  updateEvent(item.eventId, event.target.value)
                }
              >
                {['draft', 'open', 'closed', 'cancelled', 'completed'].map(
                  (status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  )
                )}
              </select>,
            ])}
          />
        )

      case 'registrations':
        return (
          <DataTable
            headers={[
              'Participant',
              'Event',
              'Type',
              'Team',
              'Payment',
              'Status',
            ]}
            rows={(data.registrations || []).map((item) => [
              item.participant?.fullName,
              item.event?.title,
              item.participationType,
              item.team ? (
                <details>
                  <summary className="cursor-pointer text-lime">
                    {item.team.teamName}
                  </summary>

                  {item.team.members?.map((member, index) => (
                    <p key={index} className="mt-2">
                      {member.fullName}
                    </p>
                  ))}
                </details>
              ) : '—',
              `${money(item.fee)} / ${item.paymentStatus}`,
              item.status,
            ])}
          />
        )

      case 'enquiries':
        return (
          <DataTable
            headers={[
              'Name',
              'Email',
              'Type',
              'Message',
              'Status',
            ]}
            rows={(data.contacts || []).map((item) => [
              item.name,
              item.email,
              item.enquiryType,
              <p className="min-w-48 max-w-md whitespace-pre-wrap wrap-break-word">
                {item.message}
              </p>,
              <select
                aria-label={`Status for ${item.enquiryId}`}
                className={selectClass}
                value={item.status}
                disabled={busy}
                onChange={(event) =>
                  updateEnquiry(item.enquiryId, event.target.value)
                }
              >
                {['new', 'in_progress', 'resolved', 'closed'].map(
                  (status) => (
                    <option key={status} value={status}>
                      {status.replaceAll('_', ' ')}
                    </option>
                  )
                )}
              </select>,
            ])}
          />
        )

      case 'passes':
        return (
          <>
            <form
              onSubmit={checkIn}
              className="mb-8 border border-lime/30 p-5"
            >
              <h3 className="font-display text-2xl uppercase text-lime">
                Validate event pass
              </h3>

              <p className="mt-3 text-sm text-cream/60">
                Scan the participant QR code using a QR reader
                and paste the decoded token below.
              </p>

              <label
                htmlFor="checkin-token"
                className="mt-5 block text-sm"
              >
                QR pass token
              </label>

              <input
                id="checkin-token"
                value={token}
                onChange={(event) => setToken(event.target.value)}
                className="mt-2 w-full border border-cream/25 bg-void p-4 font-mono text-sm outline-none focus:border-lime"
                placeholder="Paste decoded QR token"
                pattern="[a-fA-F0-9]{64}"
                required
                disabled={busy}
              />

              <button
                type="submit"
                disabled={busy}
                className="mt-4 bg-lime px-5 py-3 font-mono text-xs font-bold uppercase text-void hover:bg-cream disabled:opacity-50"
              >
                {busy ? 'Validating...' : 'Confirm check-in'}
              </button>
            </form>

            <DataTable
              headers={[
                'Participant',
                'Event',
                'Status',
                'Issued',
                'Checked in',
              ]}
              rows={(data.passes || []).map((item) => [
                item.registration?.participant?.fullName,
                item.event?.title,
                item.effectiveStatus || item.status,
                formatDate(item.issuedAt),
                formatDate(item.checkedInAt),
              ])}
            />
          </>
        )

      default:
        return null
    }
  }

  return (
    <section className="min-h-screen bg-void text-cream">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-cream/20 px-5 py-5 md:px-10">
        <div className="flex items-center gap-2">
          <Asterisk size={28} className="text-lime" />

          <span className="font-display text-3xl">
            NOVA<span className="text-solar">FEST</span>
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onBack}
            className={buttonClass}
          >
            <ArrowLeft size={16} />
            Festival
          </button>

          <button
            type="button"
            onClick={() => {
              logout()
              onBack()
            }}
            className={buttonClass}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-6 p-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:p-8">

        <aside className="border border-cream/20 p-4">
          <p className="mb-5 font-mono text-xs uppercase tracking-widest text-lime">
            Admin terminal
          </p>

          <nav
            aria-label="Admin navigation"
            className="grid grid-cols-2 gap-2 lg:grid-cols-1"
          >
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                disabled={busy}
                aria-pressed={tab === id}
                onClick={() => changeTab(id)}
                className={`flex items-center gap-3 px-3 py-4 text-left font-mono text-xs uppercase ${
                  tab === id
                    ? 'bg-lime font-bold text-void'
                    : 'border border-cream/15 hover:border-lime hover:text-lime'
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-lime">
            Administrator / {user?.fullName}
          </p>

          <div className="mb-8 mt-4 flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-display text-5xl uppercase sm:text-6xl">
              {tabs.find((item) => item.id === tab)?.label}
              <span className="text-solar">.</span>
            </h1>

            <button
              type="button"
              onClick={refresh}
              disabled={loading || busy}
              className={buttonClass}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {error && (
            <p role="alert" className="mb-5 border border-solar/40 bg-solar/5 p-4 text-solar">
              {error}
            </p>
          )}

          {notice && (
            <p role="status" className="mb-5 border border-lime/40 bg-lime/5 p-4 text-lime">
              {notice}
            </p>
          )}

          {renderContent()}

          <p className="mt-10 border-t border-cream/20 pt-5 font-mono text-xs uppercase text-cream/40">
            NOVAFEST 2026 / Administration system
          </p>
        </main>
      </div>
    </section>
  )
}
