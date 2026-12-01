
import { useId, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

function Satellite() {
  const containerRef = useRef(null)

  const uniqueId = useId()

  const gridId = `${uniqueId}-grid`
  const hatchId = `${uniqueId}-hatch`

  useGSAP(
    () => {
      const media = gsap.matchMedia()

      media.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          // Gentle satellite dish movement
          gsap.to('.satellite-dish', {
            rotation: 12,
            svgOrigin: '200 220',
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })

          // Rotating outer orbital ring
          gsap.to('.satellite-orbit', {
            rotation: 360,
            svgOrigin: '200 200',
            duration: 45,
            repeat: -1,
            ease: 'none',
          })

          // Sequential communication waves
          gsap.to('.satellite-wave', {
            opacity: 0.15,
            duration: 1.2,
            repeat: -1,
            yoyo: true,
            stagger: 0.35,
            ease: 'sine.inOut',
          })

          // Pulsing inner orbital ring
          gsap.to('.satellite-pulse-ring', {
            opacity: 0.1,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })

          // Blinking background stars
          gsap.to('.satellite-star', {
            opacity: 0.2,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            stagger: 0.4,
            ease: 'sine.inOut',
          })

          // Communication status indicators
          gsap.to('.satellite-indicator', {
            opacity: 0.25,
            duration: 0.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        }
      )

      return () => media.revert()
    },
    {
      scope: containerRef,
    }
  )

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-md select-none"
    >
      <div className="relative overflow-hidden border border-lime/30 bg-void p-3 sm:p-5">
        <svg
          viewBox="0 0 400 400"
          className="block h-auto w-full"
          role="img"
          aria-label="Retro futuristic satellite dish transmitting signals through orbital rings"
        >
          {/* SVG definitions */}
          <defs>
            <pattern
              id={gridId}
              width="25"
              height="25"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M25 0H0V25"
                fill="none"
                stroke="#C6F432"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
            </pattern>

            <pattern
              id={hatchId}
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 7L7 0"
                stroke="#101010"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          {/* Background grid */}
          <rect
            width="400"
            height="400"
            fill={`url(#${gridId})`}
          />

          {/* Outer orbital ring */}
          <circle
            className="satellite-orbit"
            cx="200"
            cy="200"
            r="175"
            fill="none"
            stroke="#7950F2"
            strokeWidth="1.5"
            strokeDasharray="5 8"
          />

          {/* Pulsing orbital ring */}
          <circle
            className="satellite-pulse-ring"
            cx="200"
            cy="200"
            r="145"
            fill="none"
            stroke="#C6F432"
            strokeWidth="1"
            opacity="0.35"
          />

          {/* Inner orbital ring */}
          <circle
            cx="200"
            cy="200"
            r="115"
            fill="none"
            stroke="#F5E9D2"
            strokeOpacity="0.12"
          />

          {/* Technical crosshair */}
          <path
            d="M25 200H375 M200 25V375"
            fill="none"
            stroke="#C6F432"
            strokeOpacity="0.12"
            strokeDasharray="3 7"
          />

          {/* Background stars */}
          <g>
            <circle
              className="satellite-star"
              cx="55"
              cy="85"
              r="3"
              fill="#C6F432"
            />

            <circle
              className="satellite-star"
              cx="335"
              cy="90"
              r="4"
              fill="#7950F2"
            />

            <circle
              className="satellite-star"
              cx="330"
              cy="290"
              r="3"
              fill="#C6F432"
            />

            <circle
              className="satellite-star"
              cx="72"
              cy="160"
              r="2"
              fill="#F5E9D2"
            />

            <circle
              className="satellite-star"
              cx="290"
              cy="42"
              r="2"
              fill="#C6F432"
            />

            <path
              d="M68 275H82 M75 268V282"
              stroke="#F5E9D2"
              strokeOpacity="0.6"
            />

            <path
              d="M306 135H320 M313 128V142"
              stroke="#F5E9D2"
              strokeOpacity="0.6"
            />
          </g>

          {/* Ground shadow */}
          <ellipse
            cx="200"
            cy="355"
            rx="100"
            ry="12"
            fill="#7950F2"
            opacity="0.15"
          />

          {/* Stationary satellite support */}
          <g>
            {/* Main support structure */}
            <path
              d="M181 226L150 332H250L219 226Z"
              fill="#7950F2"
              stroke="#F5E9D2"
              strokeWidth="2"
            />

            <path
              d="M181 226L150 332H250L219 226Z"
              fill={`url(#${hatchId})`}
            />

            {/* Support panel */}
            <path
              d="M180 255L170 317H230L220 255Z"
              fill="#101010"
              stroke="#F5E9D2"
              strokeOpacity="0.4"
            />

            {/* Indicator panel */}
            <rect
              x="188"
              y="279"
              width="24"
              height="21"
              fill="#101010"
              stroke="#C6F432"
            />

            <circle
              className="satellite-indicator"
              cx="200"
              cy="289"
              r="4"
              fill="#C6F432"
            />

            {/* Base platform */}
            <rect
              x="126"
              y="332"
              width="148"
              height="18"
              fill="#FF5722"
              stroke="#F5E9D2"
              strokeWidth="2"
            />

            <rect
              x="112"
              y="350"
              width="176"
              height="10"
              fill="#101010"
              stroke="#F5E9D2"
              strokeWidth="2"
            />

            {/* Mounting joint */}
            <circle
              cx="200"
              cy="220"
              r="23"
              fill="#FF5722"
              stroke="#101010"
              strokeWidth="3"
            />

            <circle
              cx="200"
              cy="220"
              r="9"
              fill="#101010"
              stroke="#F5E9D2"
              strokeWidth="2"
            />
          </g>

          {/* Animated dish assembly */}
          <g className="satellite-dish">
            <g transform="rotate(-35 200 220)">
              {/* Main dish body */}
              <path
                d="M95 165Q200 330 305 165Z"
                fill="#F5E9D2"
                stroke="#FF5722"
                strokeWidth="3"
              />

              {/* Dish texture */}
              <path
                d="M95 165Q200 330 305 165Z"
                fill={`url(#${hatchId})`}
              />

              {/* Dish surface details */}
              <path
                d="M135 188Q200 305 265 188"
                fill="none"
                stroke="#101010"
                strokeOpacity="0.25"
                strokeWidth="1.5"
              />

              <path
                d="M200 180V246"
                stroke="#101010"
                strokeOpacity="0.25"
                strokeWidth="1.5"
              />

              {/* Dish opening */}
              <ellipse
                cx="200"
                cy="165"
                rx="105"
                ry="22"
                fill="#101010"
                stroke="#FF5722"
                strokeWidth="3"
              />

              {/* Inner dish rim */}
              <ellipse
                cx="200"
                cy="165"
                rx="82"
                ry="14"
                fill="none"
                stroke="#7950F2"
                strokeWidth="1.5"
              />

              {/* Receiver support rods */}
              <path
                d="M200 242V105 M135 165L200 105L265 165"
                fill="none"
                stroke="#F5E9D2"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Receiver glow */}
              <circle
                cx="200"
                cy="105"
                r="14"
                fill="none"
                stroke="#C6F432"
                opacity="0.4"
              />

              {/* Signal receiver */}
              <circle
                className="satellite-indicator"
                cx="200"
                cy="105"
                r="8"
                fill="#C6F432"
              />

              {/* Communication waves */}
              <g
                fill="none"
                stroke="#C6F432"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <path
                  className="satellite-wave"
                  d="M182 85Q200 67 218 85"
                />

                <path
                  className="satellite-wave"
                  d="M168 71Q200 39 232 71"
                />

                <path
                  className="satellite-wave"
                  d="M154 57Q200 11 246 57"
                />
              </g>
            </g>
          </g>

          {/* Technical corner accents */}
          <g
            fill="none"
            stroke="#C6F432"
            strokeWidth="2"
          >
            <path d="M8 28V8H28" />
            <path d="M372 8H392V28" />
            <path d="M8 372V392H28" />
            <path d="M372 392H392V372" />
          </g>
        </svg>
      </div>
    </div>
  )
}

export default Satellite
