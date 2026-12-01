
import { useRef, useId } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

function Planet() {
  const containerRef = useRef(null)
  const clipId = useId()

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        // Floating planetary body
        gsap.to('.planet-body', {
          y: -12,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })

        // Rotating outer orbital ring
        gsap.to('.orbit-dashed', {
          rotation: 360,
          transformOrigin: '50% 50%',
          duration: 35,
          repeat: -1,
          ease: 'none',
        })

        // Orbiting satellite
        gsap.to('.satellite-orbit', {
          rotation: 360,
          svgOrigin: '250 250',
          duration: 12,
          repeat: -1,
          ease: 'none',
        })

        // Pulsating stars
        gsap.to('.planet-star', {
          opacity: 0.25,
          scale: 0.65,
          transformOrigin: '50% 50%',
          duration: 1.5,
          stagger: 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })

        // Pulsating outer ring
        gsap.to('.orbit-pulse', {
          scale: 1.06,
          opacity: 0.2,
          transformOrigin: '50% 50%',
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }
    )

    return () => media.revert()
  }, { scope: containerRef })

  return (
    <div
  ref={containerRef}
  className="relative mx-auto w-full max-w-[min(760px,76svh)] select-none"
>
      <svg
        viewBox="0 0 500 500"
        className="block h-auto w-full overflow-hidden"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="250" cy="250" r="112" />
          </clipPath>
        </defs>

        {/* Outer orbital guides */}
        <circle
          className="orbit-pulse"
          cx="250"
          cy="250"
          r="180"
          fill="none"
          stroke="#F5E9D2"
          strokeWidth="1"
          opacity="0.4"
        />

        <circle
          cx="250"
          cy="250"
          r="160"
          fill="none"
          stroke="#F5E9D2"
          strokeWidth="1"
          opacity="0.15"
        />

        {/* Rotating purple orbit */}
        <circle
          className="orbit-dashed"
          cx="250"
          cy="250"
          r="145"
          fill="none"
          stroke="#7950F2"
          strokeWidth="2"
          strokeDasharray="7 12"
        />

        {/* Main floating planet */}
        <g className="planet-body">
          <circle
            cx="250"
            cy="250"
            r="112"
            fill="#FF5722"
          />

          {/* Retro horizontal stripes */}
          <g clipPath={`url(#${clipId})`}>
            {Array.from({ length: 23 }, (_, index) => (
              <rect
                key={index}
                x="130"
                y={138 + index * 10}
                width="240"
                height={2 + index * 0.22}
                fill="#101010"
              />
            ))}
          </g>

          {/* Lime orbital ring */}
          <ellipse
            cx="250"
            cy="250"
            rx="190"
            ry="53"
            transform="rotate(-32 250 250)"
            fill="none"
            stroke="#C6F432"
            strokeWidth="3"
          />

          {/* Secondary orbital ring */}
          <ellipse
            cx="250"
            cy="250"
            rx="190"
            ry="66"
            transform="rotate(-32 250 250)"
            fill="none"
            stroke="#C6F432"
            strokeWidth="1"
            opacity="0.25"
          />
        </g>

        {/* Orbiting satellite */}
        <g className="satellite-orbit">
          <circle
            cx="395"
            cy="250"
            r="7"
            fill="#C6F432"
          />

          <circle
            cx="395"
            cy="250"
            r="13"
            fill="none"
            stroke="#C6F432"
            opacity="0.4"
          />
        </g>

        {/* Decorative stars */}
        <g
          className="planet-star"
          stroke="#F5E9D2"
          strokeWidth="2"
        >
          <path d="M390 55 V85 M375 70 H405" />
        </g>

        <g
          className="planet-star"
          stroke="#C6F432"
          strokeWidth="2"
        >
          <path d="M85 350 V374 M73 362 H97" />
        </g>

        <g
          className="planet-star"
          stroke="#7950F2"
          strokeWidth="2"
        >
          <path d="M105 90 V108 M96 99 H114" />
        </g>

        <circle
          className="planet-star"
          cx="420"
          cy="345"
          r="3"
          fill="#F5E9D2"
        />

        <circle
          className="planet-star"
          cx="65"
          cy="180"
          r="3"
          fill="#C6F432"
        />

        <circle
          className="planet-star"
          cx="310"
          cy="420"
          r="3"
          fill="#F5E9D2"
        />

      </svg>
    </div>
  )
}

export default Planet
