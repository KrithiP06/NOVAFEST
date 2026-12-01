
export function adaptEvent(event) {
  const startAt = new Date(event.startAt)

  const date = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(startAt)

  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(startAt)

  return {
    ...event,
    id: event.eventId,
    date,
    time,
    fee: event.fee / 100,
    prizePool: event.prizePool / 100,
    isFull: event.registered >= event.capacity,
    isRegistrationOpen:
      event.status === 'open' &&
      event.registered < event.capacity,
  }
}
