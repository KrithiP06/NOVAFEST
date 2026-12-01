
import { Asterisk } from 'lucide-react'

const categories = [
  'Tech',
  'Culture',
  'Gaming',
  'Innovation',
  'Music',
  'Creativity',
]

function Marquee() {
  return (
    <section
      aria-label="Festival categories"
      className="relative w-full overflow-hidden border-y-2 border-solar bg-lime py-4 text-void"
    >
      {/* Accessible category list */}
      <p className="sr-only">
        {categories.join(', ')}
      </p>

      {/* Animated marquee track */}
      <div
        aria-hidden="true"
        className="marquee-track flex w-max"
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {categories.map((category) => (
              <div
                key={category}
                className="flex shrink-0 items-center gap-8"
              >
                <span className="whitespace-nowrap font-display text-3xl uppercase tracking-wide sm:text-4xl md:text-5xl">
                  {category}
                </span>

                <Asterisk
                  size={32}
                  strokeWidth={3}
                  className="shrink-0"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Marquee
