
import {
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react'

import { EventsContext } from './EventsContext'
import { eventsApi } from '../services/api'
import { adaptEvent } from '../utils/eventAdapter'

export default function EventsProvider({ children }) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const requestId = useRef(0)

  const refreshEvents = useCallback(async () => {
    const currentRequest = ++requestId.current

    setLoading(true)
    setError('')

    try {
      const result = await eventsApi.getAll()

      const adaptedEvents = result.events.map(adaptEvent)

      if (currentRequest === requestId.current) {
        setEvents(adaptedEvents)
      }

      return adaptedEvents
    } catch (error) {
      if (currentRequest === requestId.current) {
        setError(
          error.message || 'Unable to load events.'
        )
      }

      return null
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
  const timer = window.setTimeout(() => {
    refreshEvents()
  }, 0)

  return () => {
    window.clearTimeout(timer)
    requestId.current += 1
  }
}, [refreshEvents])

  return (
    <EventsContext.Provider
      value={{
        events,
        loading,
        error,
        refreshEvents,
      }}
    >
      {children}
    </EventsContext.Provider>
  )
}
