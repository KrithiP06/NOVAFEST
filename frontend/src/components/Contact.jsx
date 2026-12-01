
import { motion, useReducedMotion } from 'motion/react'

import {
  Asterisk,
  Radio,
  ArrowDownRight,
} from 'lucide-react'

import Satellite from './Satellite'
import ContactChannels from './ContactChannels'
import ContactForm from './ContactForm'
import FAQ from './FAQ'

function Contact() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-cream/20 bg-void py-16 sm:py-20 lg:py-24"
    >
      {/* Decorative background grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(
              to right,
              #F5E9D2 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              #F5E9D2 1px,
              transparent 1px
            )
          `,
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      {/* Subtle purple background glow */}
      <div
        className="pointer-events-none absolute -left-40 top-40 -z-10 size-112.5 rounded-full bg-nova/5 blur-3xl"
        aria-hidden="true"
      />

      {/* Subtle lime background glow */}
      <div
        className="pointer-events-none absolute -right-48 top-1/3 -z-10 size-125 rounded-full bg-lime/3 blur-3xl"
        aria-hidden="true"
      />

      {/* Main section container */}
      <div className="mx-auto w-full max-w-7xl px-5 md:px-10">

        {/* Section metadata */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 12,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.4,
            ease: 'easeOut',
          }}
          className="mb-8 flex items-center justify-between gap-4 border-b border-cream/20 pb-4 sm:mb-10"
        >
          <div className="flex min-w-0 items-center gap-3">
            <Asterisk
              size={22}
              strokeWidth={2}
              className="shrink-0 text-lime"
              aria-hidden="true"
            />

            <p className="font-mono text-xs uppercase tracking-widest text-lime">
              04 / Establish contact
            </p>
          </div>

          <div
            className="hidden items-center gap-2 sm:flex"
            aria-hidden="true"
          >
            <Radio
              size={16}
              className="text-cream/50"
            />

            <span className="font-mono text-xs uppercase tracking-widest text-cream/50">
              Mission control
            </span>
          </div>
        </motion.div>

        {/* Main Contact introduction */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 24,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: 'easeOut',
          }}
          className="relative mb-10 sm:mb-14 lg:mb-16"
        >
          <div className="flex items-end justify-between gap-6">
            <div className="min-w-0">
              <h2
                id="contact-heading"
                className="font-display text-[clamp(3.25rem,10vw,8rem)] uppercase leading-[0.95] tracking-tight"
              >
                <span className="block text-cream">
                  Mission
                </span>

                <span className="block text-solar">
                  Control.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/70 sm:text-lg lg:text-xl">
                Questions? Establish a connection with
                our team. Find information about
                NOVAFEST, events, participation and
                registration.
              </p>
            </div>

            {/* Decorative directional arrow */}
            <ArrowDownRight
              size={110}
              strokeWidth={0.8}
              className="hidden shrink-0 text-lime/70 lg:block"
              aria-hidden="true"
            />
          </div>
        </motion.div>

        {/* Main communication layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 xl:gap-16">

          {/* Left column */}
          <div className="flex min-w-0 flex-col gap-8">

            {/* Animated satellite artwork */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 20,
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.55,
                ease: 'easeOut',
              }}
              className="min-w-0"
            >
              <Satellite />
            </motion.div>

            {/* Communication channels */}
            <ContactChannels />
          </div>

          {/* Right column */}
          <div className="min-w-0">
            <ContactForm />
          </div>
        </div>

        {/* Full-width Information Database */}
        <div className="mt-16 border-t border-cream/20 pt-12 sm:mt-20 sm:pt-16 lg:mt-24 lg:pt-20">
          <FAQ />
        </div>

      </div>
    </section>
  )
}

export default Contact
