
import { motion, useReducedMotion } from 'motion/react'
import {
  Asterisk,
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
} from 'lucide-react'

import {
  footerInfo,
  footerNavigation,
  backToTop,
} from '../data/footer'

function handleNavigation(event, href) {
  // Preserve normal browser behavior for modified clicks
  if (
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  ) {
    return
  }

  const target = document.getElementById(href.slice(1))

  if (!target) return

  event.preventDefault()

  if (window.location.hash !== href) {
    window.history.pushState(null, '', href)
  }

  requestAnimationFrame(() => {
    const navbar = document.querySelector('header')
    const navbarHeight = navbar?.offsetHeight ?? 0

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight

    // Move keyboard focus to the destination
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1')
    }

    target.focus({ preventScroll: true })

    window.scrollTo({
      top: Math.max(0, targetPosition),
      left: 0,
      behavior: 'instant',
    })
  })
}

function FooterLink({ link }) {
  return (
    <li>
      <a
        href={link.href}
        onClick={(event) =>
          handleNavigation(event, link.href)
        }
        className="group inline-flex min-h-11 items-center gap-2 py-2 text-sm text-cream/75 transition-colors duration-200 hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime motion-reduce:transition-none sm:text-base"
      >
        <span>{link.label}</span>

        <ArrowUpRight
          size={14}
          strokeWidth={1.8}
          aria-hidden="true"
          className="shrink-0 text-lime opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
        />
      </a>
    </li>
  )
}

function Footer() {
  const reduceMotion = useReducedMotion()

  return (
    <footer
      id="footer"
      className="border-t-2 border-lime bg-void text-cream"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-10 md:px-10 md:py-12">

        {/* Main Footer content */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 16 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.45,
            ease: 'easeOut',
          }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12"
        >

          {/* Festival branding */}
          <div className="min-w-0">
            <a
              href={footerInfo.homeHref}
              onClick={(event) =>
                handleNavigation(event, footerInfo.homeHref)
              }
              aria-label="NOVAFEST home"
              className="group inline-flex max-w-full items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
            >
              <span className="font-body text-3xl font-bold tracking-tight text-cream sm:text-4xl">
                {footerInfo.brand}
              </span>

              <Asterisk
                size={32}
                strokeWidth={2.5}
                aria-hidden="true"
                className="shrink-0 text-solar motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45"
              />
            </a>

            <p className="mt-3 text-sm leading-relaxed text-cream/65 sm:text-base">
              {footerInfo.tagline}
            </p>

            <div className="mt-5 flex items-center gap-2 text-lime">
              <CalendarDays
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              <time
                dateTime="2026-12-25"
                className="font-mono text-xs tracking-wider"
              >
                {footerInfo.festivalDate}
              </time>
            </div>
          </div>

          {/* Navigation columns */}
          <nav
            aria-label="Footer navigation"
            className="grid min-w-0 grid-cols-2 gap-4 sm:gap-8"
          >
            {footerNavigation.map((group) => (
              <div key={group.id} className="min-w-0">
                <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-lime">
                  {group.title}
                </h2>

                <ul>
                  {group.links.map((link) => (
                    <FooterLink
                      key={link.label}
                      link={link}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </motion.div>

        {/* Copyright and back-to-top control */}
        <div className="mt-8 flex flex-col-reverse items-start gap-5 border-t border-cream/20 pt-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="font-mono text-xs text-cream/60">
            © {footerInfo.year} {footerInfo.brand}
          </p>

          <a
            href={backToTop.href}
            onClick={(event) =>
              handleNavigation(event, backToTop.href)
            }
            className="group inline-flex min-h-11 items-center gap-3 font-mono text-xs font-bold uppercase tracking-wider text-cream transition-colors duration-200 hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime motion-reduce:transition-none"
          >
            <span>{backToTop.label}</span>

            <span className="flex size-11 shrink-0 items-center justify-center border border-lime/50 text-lime transition-colors duration-200 group-hover:border-lime group-hover:bg-lime group-hover:text-void group-focus-visible:border-lime group-focus-visible:bg-lime group-focus-visible:text-void motion-reduce:transition-none">
              <ArrowUp
                size={20}
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
