
import { useId, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

function Astronaut() {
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
          // Gentle astronaut floating animation
          gsap.to('.astronaut-body', {
            y: -12,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })

          // Primary rotating orbital ring
          gsap.to('.astronaut-orbit', {
            rotation: 360,
            svgOrigin: '200 200',
            duration: 24,
            repeat: -1,
            ease: 'none',
          })

          // Secondary rotating orbital ring
          gsap.to('.astronaut-dashed-ring', {
            rotation: -360,
            svgOrigin: '200 200',
            duration: 50,
            repeat: -1,
            ease: 'none',
          })

          // Pulsating stars
          gsap.to('.astronaut-star', {
            opacity: 0.2,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            stagger: 0.3,
            ease: 'sine.inOut',
          })

          // Breathing radar ring
          gsap.to('.astronaut-pulse-ring', {
            opacity: 0.15,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })

          // Spacesuit indicator light
          gsap.to('.astronaut-indicator', {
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
    { scope: containerRef }
  )

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-lg select-none"
    >
      <div className="relative overflow-hidden border border-lime/30 bg-void p-3 sm:p-5">

        {/* Original SVG astronaut illustration */}
        <svg
          viewBox="0 0 400 400"
          className="block h-auto w-full"
          role="img"
          aria-label="Retro futuristic astronaut surrounded by orbital rings and stars"
        >
          <defs>

            {/* Technical background grid */}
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
              />
            </pattern>

            {/* Retro spacesuit texture */}
            <pattern
              id={hatchId}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 6L6 0"
                stroke="#101010"
                strokeOpacity="0.15"
              />
            </pattern>

          </defs>

          {/* Background grid */}
          <rect
            width="400"
            height="400"
            fill={`url(#${gridId})`}
          />

          {/* Outer dashed orbital ring */}
          <circle
            className="astronaut-dashed-ring"
            cx="200"
            cy="200"
            r="175"
            fill="none"
            stroke="#7950F2"
            strokeWidth="1.5"
            strokeDasharray="5 7"
          />

          {/* Pulsating radar ring */}
          <circle
            className="astronaut-pulse-ring"
            cx="200"
            cy="200"
            r="145"
            fill="none"
            stroke="#C6F432"
            strokeOpacity="0.5"
          />

          {/* Inner radar ring */}
          <circle
            cx="200"
            cy="200"
            r="120"
            fill="none"
            stroke="#F5E9D2"
            strokeOpacity="0.12"
          />

          {/* Crosshair lines */}
          <path
            d="M200 15V385M15 200H385"
            stroke="#C6F432"
            strokeOpacity="0.15"
          />

          {/* Rotating orbital system */}
          <g className="astronaut-orbit">
            <g transform="rotate(-32 200 200)">

              <ellipse
                cx="200"
                cy="200"
                rx="185"
                ry="48"
                fill="none"
                stroke="#C6F432"
                strokeWidth="1.5"
              />

              {/* Orbiting satellite marker */}
              <circle
                cx="385"
                cy="200"
                r="5"
                fill="#C6F432"
              />

              <circle
                cx="385"
                cy="200"
                r="10"
                fill="none"
                stroke="#C6F432"
                strokeOpacity="0.4"
              />

            </g>
          </g>

          {/* Lime background stars */}
          <g fill="#C6F432">

            <circle
              className="astronaut-star"
              cx="43"
              cy="65"
              r="4"
            />

            <circle
              className="astronaut-star"
              cx="348"
              cy="265"
              r="3"
            />

            <circle
              className="astronaut-star"
              cx="60"
              cy="350"
              r="3"
            />

          </g>

          {/* Purple background stars */}
          <g fill="#7950F2">

            <circle
              className="astronaut-star"
              cx="327"
              cy="58"
              r="4"
            />

            <circle
              className="astronaut-star"
              cx="40"
              cy="220"
              r="3"
            />

          </g>

          {/* Decorative star crosses */}
          <g
            stroke="#F5E9D2"
            strokeWidth="2"
            fill="none"
          >
            <path
              className="astronaut-star"
              d="M345 35V57M334 46H356"
            />

            <path
              className="astronaut-star"
              d="M35 148V164M27 156H43"
            />

            <path
              className="astronaut-star"
              d="M360 330V344M353 337H367"
            />

          </g>

          {/* Floating astronaut */}
          <g className="astronaut-body">

            {/* Life support backpack */}
            <rect
              x="124"
              y="180"
              width="152"
              height="135"
              rx="16"
              fill="#7950F2"
              stroke="#101010"
              strokeWidth="4"
            />

            {/* Main spacesuit */}
            <path
              d="
                M143 188
                L95 214
                L54 304
                L98 329
                L139 265
                L132 351
                H268
                L261 265
                L302 329
                L346 304
                L305 214
                L257 188
                Z
              "
              fill="#F5E9D2"
              stroke="#101010"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Spacesuit texture */}
            <path
              d="
                M143 188
                L95 214
                L54 304
                L98 329
                L139 265
                L132 351
                H268
                L261 265
                L302 329
                L346 304
                L305 214
                L257 188
                Z
              "
              fill={`url(#${hatchId})`}
            />

            {/* Orange harness straps */}
            <path
              d="M143 199L155 351M257 199L245 351"
              stroke="#FF5722"
              strokeWidth="14"
            />

            {/* Purple arm bands */}
            <path
              d="M73 267L113 286M287 286L327 267"
              stroke="#7950F2"
              strokeWidth="12"
            />

            {/* Spacesuit seam details */}
            <path
              d="M137 333H263M98 310L112 290M302 310L288 290"
              fill="none"
              stroke="#101010"
              strokeOpacity="0.35"
              strokeWidth="2"
            />

            {/* Chest control panel */}
            <rect
              x="161"
              y="245"
              width="78"
              height="58"
              rx="4"
              fill="#101010"
              stroke="#7950F2"
              strokeWidth="3"
            />

            {/* Animated control panel light */}
            <circle
              className="astronaut-indicator"
              cx="176"
              cy="260"
              r="5"
              fill="#C6F432"
            />

            {/* Secondary control panel light */}
            <circle
              cx="192"
              cy="260"
              r="5"
              fill="#FF5722"
            />

            {/* Control panel display */}
            <path
              d="
                M207 260H226
                M173 275H227
                M173 283H215
                M173 291H221
              "
              stroke="#C6F432"
              strokeWidth="2"
            />

            {/* Helmet collar */}
            <rect
              x="152"
              y="174"
              width="96"
              height="26"
              rx="5"
              fill="#FF5722"
              stroke="#101010"
              strokeWidth="4"
            />

            {/* Helmet shell */}
            <ellipse
              cx="200"
              cy="118"
              rx="82"
              ry="86"
              fill="#F5E9D2"
              stroke="#101010"
              strokeWidth="4"
            />

            {/* Helmet visor */}
            <path
              d="
                M136 90
                Q200 45 264 90
                L269 139
                Q200 181 131 139
                Z
              "
              fill="#101010"
              stroke="#FF5722"
              strokeWidth="5"
            />

            {/* Purple visor reflections */}
            <path
              d="M147 93L207 70M156 112L250 79"
              stroke="#7950F2"
              strokeWidth="7"
              strokeLinecap="round"
            />

            {/* Lime visor reflection */}
            <path
              d="M143 143Q200 174 257 143"
              fill="none"
              stroke="#C6F432"
              strokeOpacity="0.5"
              strokeWidth="2"
            />

            {/* Left helmet communication module */}
            <rect
              x="108"
              y="105"
              width="19"
              height="34"
              rx="5"
              fill="#FF5722"
              stroke="#101010"
              strokeWidth="3"
            />

            {/* Right helmet communication module */}
            <rect
              x="273"
              y="105"
              width="19"
              height="34"
              rx="5"
              fill="#FF5722"
              stroke="#101010"
              strokeWidth="3"
            />

            {/* Helmet accent stripe */}
            <path
              d="M185 48H215"
              stroke="#FF5722"
              strokeWidth="5"
              strokeLinecap="round"
            />

          </g>

          {/* Decorative corner markers */}
          <path
            d="
              M7 7H30
              M7 7V30
              M393 7H370
              M393 7V30
              M7 393H30
              M7 393V370
              M393 393H370
              M393 393V370
            "
            fill="none"
            stroke="#C6F432"
            strokeWidth="2"
          />

        </svg>
      </div>
    </div>
  )
}

export default Astronaut
