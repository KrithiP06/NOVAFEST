
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Radio, Activity } from 'lucide-react'

// Festival launch configuration
const FESTIVAL_DATE = '2026-12-25T10:00:00+05:30'

const FESTIVAL_TIMESTAMP = new Date(
  FESTIVAL_DATE
).getTime()

// Calculate the remaining time
function getTimeRemaining() {
  const difference = Math.max(
    0,
    FESTIVAL_TIMESTAMP - Date.now()
  )

  const totalSeconds = Math.ceil(difference / 1000)

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    hasLaunched: difference === 0,
  }
}

// Format numbers with leading zeros
function formatNumber(value) {
  return String(value).padStart(2, '0')
}

// Animated radar component
function Radar() {
  const reduceMotion = useReducedMotion()

  const signals = [
    { x: 126, y: 57, color: '#C6F432' },
    { x: 62, y: 113, color: '#FF5722' },
    { x: 143, y: 127, color: '#C6F432' },
  ]

  return (
    <svg
      viewBox="0 0 200 200"
      className="mx-auto block h-auto w-full max-w-36"
      aria-hidden="true"
      focusable="false"
    >
      {/* Radar background */}
      <circle
        cx="100"
        cy="100"
        r="85"
        fill="#C6F432"
        opacity="0.025"
      />

      {/* Concentric radar rings */}
      {[20, 40, 60, 80].map((radius) => (
        <circle
          key={radius}
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#C6F432"
          strokeWidth="0.8"
          opacity="0.3"
        />
      ))}

      {/* Radar crosshair */}
      <g
        stroke="#C6F432"
        strokeWidth="0.7"
        opacity="0.2"
      >
        <path d="M100 15 V185" />
        <path d="M15 100 H185" />
        <path d="M43 43 L157 157" />
        <path d="M43 157 L157 43" />
      </g>

      {/* Outer measurement ticks */}
      {Array.from({ length: 36 }, (_, index) => (
        <line
          key={index}
          x1="100"
          y1="10"
          x2="100"
          y2={index % 3 === 0 ? 16 : 13}
          transform={`rotate(${index * 10} 100 100)`}
          stroke="#C6F432"
          strokeWidth="1"
          opacity={index % 3 === 0 ? 0.7 : 0.25}
        />
      ))}

      {/* Rotating radar scanner */}
      <motion.g
        style={{
          transformOrigin: '100px 100px',
          transformBox: 'view-box',
        }}
        animate={{
          rotate: reduceMotion ? 0 : 360,
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                duration: 5,
                repeat: Infinity,
                ease: 'linear',
              }
        }
      >
        {/* Radar sweep trail */}
        {Array.from({ length: 15 }, (_, index) => (
          <path
            key={index}
            d="M100 100 L100 20 A80 80 0 0 1 108.36 20.44 Z"
            transform={`rotate(${index * 6} 100 100)`}
            fill="#C6F432"
            opacity={0.015 + index * 0.015}
          />
        ))}

        {/* Scanner leading edge */}
        <line
          x1="100"
          y1="100"
          x2="180"
          y2="100"
          stroke="#C6F432"
          strokeWidth="1.5"
        />
      </motion.g>

      {/* Pulsating radar signals */}
      {signals.map((signal, index) => (
        <g key={index}>
          <motion.circle
            cx={signal.x}
            cy={signal.y}
            r="7"
            fill="none"
            stroke={signal.color}
            animate={
              reduceMotion
                ? { opacity: 0.4 }
                : { opacity: [0.15, 0.8, 0.15] }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 2,
                    delay: index * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
          />

          <circle
            cx={signal.x}
            cy={signal.y}
            r="2.8"
            fill={signal.color}
          />
        </g>
      ))}

      {/* Radar center */}
      <circle
        cx="100"
        cy="100"
        r="3"
        fill="#C6F432"
      />
    </svg>
  )
}

// Reusable countdown number block
function CountdownUnit({ value, label, highlight }) {
  return (
    <div className="flex min-w-0 flex-col items-center justify-center border border-cream/15 bg-cream/5 px-1 py-2">
      <span
        className={`font-mono text-2xl font-bold leading-none tabular-nums sm:text-3xl ${
          highlight ? 'text-lime' : 'text-cream'
        }`}
      >
        {formatNumber(value)}
      </span>

      <span className="mt-2 font-mono text-[9px] uppercase tracking-wider text-cream/60">
        {label}
      </span>
    </div>
  )
}

// Main countdown panel
function Countdown() {
  const reduceMotion = useReducedMotion()

  const [timeLeft, setTimeLeft] = useState(
    getTimeRemaining
  )

  // Update the countdown every second
  useEffect(() => {
    const timer = window.setInterval(() => {
      const remaining = getTimeRemaining()

      setTimeLeft(remaining)

      if (remaining.hasLaunched) {
        window.clearInterval(timer)
      }
    }, 1000)

    // Clean up when the component unmounts
    return () => window.clearInterval(timer)
  }, [])

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  return (
    <motion.aside
      aria-label="Festival launch countdown"
      initial={
        reduceMotion
          ? false
          : { opacity: 0, x: 20 }
      }
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
      }}
      className="relative w-full border border-cream/20 bg-void/80 p-4 backdrop-blur-md"
    >
      {/* Futuristic corner accents */}
      <span
        aria-hidden="true"
        className="absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-lime"
      />

      <span
        aria-hidden="true"
        className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-lime"
      />

      {/* Panel status */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-lime opacity-75 motion-safe:animate-ping" />

            <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
          </span>

          <span className="font-mono text-[10px] tracking-wider text-lime">
            SIGNAL ACQUIRED
          </span>
        </div>

        <Radio
          size={16}
          className="shrink-0 text-lime"
          aria-hidden="true"
        />
      </div>

      {/* Animated radar — desktop only */}
      <div className="my-2 hidden lg:block">
        <Radar />
      </div>

      {/* Countdown heading */}
      <h2 className="mt-3 text-center font-body text-lg font-bold uppercase tracking-tight lg:mt-0">
        {timeLeft.hasLaunched
          ? 'NOVAFEST IS LIVE'
          : 'TIME TO LAUNCH'}
      </h2>

      {/* Countdown values */}
      <div
        role="timer"
        aria-live="off"
        className="mt-3 grid grid-cols-4 gap-1.5 lg:grid-cols-2 lg:gap-2"
      >
        {units.map((unit) => (
          <CountdownUnit
            key={unit.label}
            value={unit.value}
            label={unit.label}
            highlight={unit.label === 'Seconds'}
          />
        ))}
      </div>

      {/* Festival launch date */}
      <time
        dateTime={FESTIVAL_DATE}
        className="mt-3 block text-center font-mono text-[10px] uppercase tracking-wider text-cream/70"
      >
        25 DEC 2026 · 10:00 IST
      </time>

      {/* Bottom panel status */}
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-cream/15 pt-3">
        <span className="font-mono text-[9px] uppercase tracking-wider text-lime">
          {timeLeft.hasLaunched
            ? 'LAUNCH COMPLETE'
            : 'AWAITING LIFTOFF'}
        </span>

        <Activity
          size={15}
          className="shrink-0 text-lime"
          aria-hidden="true"
        />
      </div>
    </motion.aside>
  )
}

export default Countdown
