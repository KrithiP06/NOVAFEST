
import { useId, useState } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  Plus,
  Minus,
  Asterisk,
} from 'lucide-react'

import { faqs } from '../data/faqs'

// Individual FAQ accordion item
function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
  reduceMotion,
}) {
  const uniqueId = useId()

  const buttonId = `${uniqueId}-button`
  const panelId = `${uniqueId}-panel`

  const questionNumber = String(index + 1).padStart(
    2,
    '0'
  )

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 14,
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
        duration: reduceMotion ? 0 : 0.4,
        delay: reduceMotion ? 0 : index * 0.05,
        ease: 'easeOut',
      }}
      className={`min-w-0 border transition-colors duration-300 motion-reduce:transition-none ${
        isOpen
          ? 'border-lime/70 bg-lime/5'
          : 'border-cream/15 bg-cream/3 hover:border-cream/40'
      }`}
    >
      {/* Question heading */}
      <h4>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(faq.id)}
          className="group flex w-full min-w-0 cursor-pointer items-center gap-3 p-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lime sm:gap-5 sm:p-5"
        >
          {/* Question number */}
          <span
            className="shrink-0 font-mono text-xs text-lime sm:text-sm"
            aria-hidden="true"
          >
            {questionNumber}
          </span>

          {/* Category and question */}
          <span className="min-w-0 flex-1">
            <span className="mb-1 block font-mono text-xs uppercase tracking-wider text-cream/50">
              {faq.category}
            </span>

            <span
              className={`block wrap-break-word font-body text-base font-bold leading-snug transition-colors duration-200 motion-reduce:transition-none sm:text-lg ${
                isOpen
                  ? 'text-lime'
                  : 'text-cream group-hover:text-lime'
              }`}
            >
              {faq.question}
            </span>
          </span>

          {/* Expand and collapse icon */}
          <span
            className={`flex size-9 shrink-0 items-center justify-center border transition-colors duration-200 motion-reduce:transition-none sm:size-10 ${
              isOpen
                ? 'border-lime bg-lime text-void'
                : 'border-cream/20 text-lime group-hover:border-lime/60'
            }`}
            aria-hidden="true"
          >
            <AnimatePresence
              initial={false}
              mode="wait"
            >
              <motion.span
                key={isOpen ? 'minus' : 'plus'}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        rotate: -90,
                      }
                }
                animate={{
                  opacity: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : 90,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}
                className="flex items-center justify-center"
              >
                {isOpen ? (
                  <Minus
                    size={19}
                    strokeWidth={2}
                  />
                ) : (
                  <Plus
                    size={19}
                    strokeWidth={2}
                  />
                )}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>
      </h4>

      {/* Accessible answer panel */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
      >
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="answer"
              initial={
                reduceMotion
                  ? false
                  : {
                      height: 0,
                      opacity: 0,
                    }
              }
              animate={{
                height: 'auto',
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: 'easeInOut',
              }}
              className="overflow-hidden"
            >
              <div className="mx-4 border-t border-lime/20 pb-5 pt-4 sm:mx-5 sm:pb-6">
                <p className="wrap-break-word text-sm leading-relaxed text-cream/75 sm:pl-9 sm:text-base">
                  {faq.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// Main Information Database component
function FAQ() {
  const reduceMotion = useReducedMotion()

  const [openId, setOpenId] = useState(null)

  // Keep only one question expanded
  function handleToggle(id) {
    setOpenId((currentId) =>
      currentId === id ? null : id
    )
  }

  const recordCount = String(faqs.length).padStart(
    2,
    '0'
  )

  return (
    <section
  id="faq"
  aria-labelledby="faq-heading"
  className="w-full min-w-0 scroll-mt-20"
>
      {/* Information Database introduction */}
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
          amount: 0.2,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.5,
          ease: 'easeOut',
        }}
        className="mb-7 sm:mb-9"
      >
        {/* Section label */}
        <div className="mb-5 flex items-center gap-3">
          <Asterisk
            size={20}
            strokeWidth={2}
            className="shrink-0 text-lime"
            aria-hidden="true"
          />

          <p className="font-mono text-xs font-bold uppercase tracking-widest text-lime">
            Information database
          </p>

          <div
            className="h-px flex-1 bg-cream/20"
            aria-hidden="true"
          />
        </div>

        {/* Main heading */}
        <h3
          id="faq-heading"
          className="font-display text-5xl uppercase leading-none text-cream sm:text-6xl lg:text-7xl"
        >
          Quick{' '}
          <span className="text-solar">
            answers.
          </span>
        </h3>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/65 sm:text-base">
          Everything you need to know before launch.
          Explore frequently asked questions about
          NOVAFEST, events and registration.
        </p>
      </motion.div>

      {/* FAQ accordion */}
      <div className="flex flex-col gap-3">
        {faqs.map((faq, index) => (
          <FAQItem
            key={faq.id}
            faq={faq}
            index={index}
            isOpen={openId === faq.id}
            onToggle={handleToggle}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>

      {/* Database footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 pt-4">
        <div className="flex items-center gap-2">
          <span
            className="size-2 shrink-0 rounded-full bg-lime"
            aria-hidden="true"
          />

          <p className="font-mono text-xs uppercase tracking-wider text-cream/50">
            {recordCount} information records
          </p>
        </div>

        <p className="font-mono text-xs uppercase tracking-wider text-cream/50">
          NOVAFEST 2026
        </p>
      </div>
    </section>
  )
}

export default FAQ
