
import { motion, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'

function RegistrationProgress({ steps, currentStep }) {
  const reduceMotion = useReducedMotion()

  const currentIndex = steps.findIndex(
    (step) => step.id === currentStep
  )

  const activeIndex = Math.max(0, currentIndex)

  const progress =
    steps.length > 1
      ? (activeIndex / (steps.length - 1)) * 100
      : 0

  return (
    <div className="w-full">
      {/* Progress information */}
      <div className="mb-5 flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-wider">
        <span className="text-lime">
          Step {String(activeIndex + 1).padStart(2, '0')}
          {' / '}
          {String(steps.length).padStart(2, '0')}
        </span>

        <span className="text-cream/60">
          {Math.round(progress)}% progress
        </span>
      </div>

      {/* Animated progress bar */}
      <div
        role="progressbar"
        aria-label="Registration progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        className="mb-6 h-1 overflow-hidden bg-cream/10"
      >
        <motion.div
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{
            duration: reduceMotion ? 0 : 0.4,
            ease: 'easeOut',
          }}
          className="h-full bg-lime"
        />
      </div>

      {/* Registration steps */}
      <ol
        aria-label="Registration steps"
        className="grid gap-2 sm:gap-4"
        style={{
          gridTemplateColumns:
            `repeat(${steps.length}, minmax(0, 1fr))`,
        }}
      >
        {steps.map((step, index) => {
          const isActive = index === activeIndex
          const isCompleted = index < activeIndex

          return (
            <li
              key={step.id}
              aria-current={isActive ? 'step' : undefined}
              className="min-w-0"
            >
              <div
                className={`flex min-h-24 flex-col gap-3 border p-2 sm:p-4 ${
                  isActive
                    ? 'border-lime bg-lime/5'
                    : isCompleted
                      ? 'border-lime/30 bg-lime/3'
                      : 'border-cream/15 bg-cream/3'
                }`}
              >
                <motion.span
                  initial={false}
                  animate={{
                    scale:
                      isActive && !reduceMotion ? 1.05 : 1,
                  }}
                  className={`flex size-8 items-center justify-center border font-mono text-xs font-bold sm:size-10 ${
                    isActive
                      ? 'border-lime bg-lime text-void'
                      : isCompleted
                        ? 'border-lime/50 text-lime'
                        : 'border-cream/20 text-cream/50'
                  }`}
                >
                  {isCompleted ? (
                    <Check size={18} aria-hidden="true" />
                  ) : (
                    String(index + 1).padStart(2, '0')
                  )}
                </motion.span>

                <div>
                  <p
                    className={`wrap-break-word text-xs font-bold uppercase sm:text-sm ${
                      isActive || isCompleted
                        ? 'text-lime'
                        : 'text-cream/60'
                    }`}
                  >
                    {step.title}
                  </p>

                  <p className="mt-1 hidden text-xs text-cream/50 lg:block">
                    {step.description}
                  </p>

                  {isCompleted && (
                    <span className="sr-only">
                      Completed
                    </span>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default RegistrationProgress
