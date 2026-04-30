import { useState } from 'react'

const DURATION_OPTIONS = [
  { value: '1', label: '1 hour' },
  { value: '1.5', label: '1.5 hours' },
  { value: '2', label: '2 hours' },
  { value: '2.5', label: '2.5 hours' },
  { value: '3', label: '3 hours' },
]

function getMinDateTime() {
  const now = new Date()
  // Round up to the next 15-minute interval and add a 1-hour buffer
  now.setMinutes(now.getMinutes() + 60)
  now.setSeconds(0)
  now.setMilliseconds(0)
  const pad = (n) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`
}

export default function BookingPage() {
  const [guests, setGuests] = useState('')
  const [dateTime, setDateTime] = useState('')
  const [duration, setDuration] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const newErrors = {}

    const guestsNum = Number(guests)
    if (!guests) {
      newErrors.guests = 'Number of guests is required.'
    } else if (!Number.isInteger(guestsNum) || guestsNum < 1 || guestsNum > 20) {
      newErrors.guests = 'Please enter a whole number of guests between 1 and 20.'
    }

    if (!dateTime) {
      newErrors.dateTime = 'Date and time are required.'
    } else {
      const selected = new Date(dateTime)
      if (selected <= new Date()) {
        newErrors.dateTime = 'Please select a future date and time.'
      }
    }

    if (!duration) {
      newErrors.duration = 'Duration is required.'
    }

    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      const booking = {
        guests: Number(guests),
        dateTime,
        duration: `${duration} hour${Number(duration) === 1 ? '' : 's'}`,
      }
      console.log('Booking details:', booking)
      setSubmitted(true)
    }
  }

  function handleReset() {
    setGuests('')
    setDateTime('')
    setDuration('')
    setErrors({})
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-10 max-w-md w-full text-center">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-stone-900 mb-2">Reservation Received</h2>
          <p className="text-stone-500 mb-8">
            Your booking details have been logged. Check the browser console for the full summary.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="w-full py-3 px-6 bg-stone-900 hover:bg-stone-700 text-white rounded-xl font-medium transition-colors"
          >
            Make Another Booking
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-8 max-w-md w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-stone-900 tracking-tight">Reserve a Table</h1>
          <p className="text-stone-500 mt-1 text-sm">Fill in your details to book a table with us.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Number of Guests */}
          <div>
            <label htmlFor="guests" className="block text-sm font-medium text-stone-700 mb-1.5">
              Number of Guests
            </label>
            <input
              id="guests"
              type="number"
              min="1"
              max="20"
              step="1"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              placeholder="e.g. 2"
              aria-describedby={errors.guests ? 'guests-error' : undefined}
              className={`w-full rounded-xl border px-4 py-3 text-stone-900 placeholder-stone-400 text-sm outline-none focus:ring-2 transition-shadow ${
                errors.guests
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-stone-200 focus:ring-stone-200'
              }`}
            />
            {errors.guests && (
              <p id="guests-error" role="alert" className="mt-1.5 text-xs text-red-600">
                {errors.guests}
              </p>
            )}
          </div>

          {/* Date and Time */}
          <div>
            <label htmlFor="dateTime" className="block text-sm font-medium text-stone-700 mb-1.5">
              Date &amp; Time
            </label>
            <input
              id="dateTime"
              type="datetime-local"
              min={getMinDateTime()}
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              aria-describedby={errors.dateTime ? 'dateTime-error' : undefined}
              className={`w-full rounded-xl border px-4 py-3 text-stone-900 text-sm outline-none focus:ring-2 transition-shadow ${
                errors.dateTime
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-stone-200 focus:ring-stone-200'
              }`}
            />
            {errors.dateTime && (
              <p id="dateTime-error" role="alert" className="mt-1.5 text-xs text-red-600">
                {errors.dateTime}
              </p>
            )}
          </div>

          {/* Duration */}
          <div>
            <label htmlFor="duration" className="block text-sm font-medium text-stone-700 mb-1.5">
              Duration
            </label>
            <select
              id="duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              aria-describedby={errors.duration ? 'duration-error' : undefined}
              className={`w-full rounded-xl border px-4 py-3 text-stone-900 text-sm outline-none focus:ring-2 transition-shadow appearance-none bg-white ${
                errors.duration
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-stone-200 focus:ring-stone-200'
              } ${!duration ? 'text-stone-400' : ''}`}
            >
              <option value="" disabled>Select duration</option>
              {DURATION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {errors.duration && (
              <p id="duration-error" role="alert" className="mt-1.5 text-xs text-red-600">
                {errors.duration}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 bg-stone-900 hover:bg-stone-700 text-white rounded-xl font-medium text-sm transition-colors mt-2"
          >
            Book Table
          </button>
        </form>
      </div>
    </div>
  )
}
