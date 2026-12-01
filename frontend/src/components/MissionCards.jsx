
import { motion, useReducedMotion } from 'motion/react'
import {
  Cpu,
  Palette,
  Trophy,
  Users,
  ArrowUpRight,
  Asterisk,
} from 'lucide-react'

// Mission card configuration
const missions = [
  {
    id: '01',
    title: 'Innovation',
    tagline: 'Turn ideas into reality.',
    description:
      'Experiment, build and push the boundaries of technology. Transform curiosity into meaningful creations.',
    icon: Cpu,
    accent: '#C6F432',
  },
  {
    id: '02',
    title: 'Creativity',
    tagline: 'Express without limits.',
    description:
      'Bring imagination to life through art, music, design and performance. Make your unique voice heard.',
    icon: Palette,
    accent: '#FF5722',
  },
  {
    id: '03',
    title: 'Competition',
    tagline: 'Challenge your potential.',
    description:
      'Test your skills, embrace new challenges and aim for excellence. Discover what you are capable of.',
    icon: Trophy,
    accent: '#7950F2',
  },
  {
    id: '04',
    title: 'Community',
    tagline: 'Connect and collaborate.',
    description:
      'Meet curious minds, build lasting connections and create unforgettable experiences together.',
    icon: Users,
    accent: '#F5E9D2',
  },
]

// Reusable mission card
function MissionCard({ mission, index, reduceMotion }) {
  const Icon = mission.icon

  return (
    <motion.article
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 28 }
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
        delay: reduceMotion ? 0 : index * 0.1,
        ease: 'easeOut',
      }}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -5 }
      }
      style={{
        '--mission-accent': mission.accent,
      }}
      className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden border border-cream/20 bg-cream/3 p-5 transition-colors duration-300 hover:border-(--mission-accent) sm:p-7 lg:p-8"
    >
      {/* Accent background glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-(--mission-accent) opacity-0 transition-opacity duration-300 group-hover:opacity-5"
        aria-hidden="true"
      />

      {/* Decorative background grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(245,233,210,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,233,210,0.2) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        aria-hidden="true"
      />

      {/* Decorative orbital circles */}
      <div
        className="pointer-events-none absolute -right-16 -bottom-16 -z-10 size-52 rounded-full border border-(--mission-accent) opacity-10 transition-opacity duration-300 group-hover:opacity-30"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-10 -bottom-10 -z-10 size-52 rounded-full border border-(--mission-accent) opacity-10 transition-opacity duration-300 group-hover:opacity-20"
        aria-hidden="true"
      />

      {/* Card number and decorative arrow */}
      <div
        className="mb-7 flex items-center justify-between"
        aria-hidden="true"
      >
        <span className="font-mono text-xs tracking-widest text-(--mission-accent)">
          {mission.id}
        </span>

        <ArrowUpRight
          size={23}
          strokeWidth={1.8}
          className="text-(--mission-accent) transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
        />
      </div>

      {/* Mission icon */}
      <div className="mb-6">
        <div
          className="inline-flex size-16 items-center justify-center border border-(--mission-accent) bg-(--mission-accent)/5 text-(--mission-accent) transition-transform duration-300 motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6 sm:size-20"
          aria-hidden="true"
        >
          <Icon
            size={36}
            strokeWidth={1.5}
          />
        </div>
      </div>

      {/* Mission content */}
      <div className="flex-1">
        <h3 className="wrap-break-word font-display text-3xl uppercase leading-none text-cream sm:text-4xl">
          {mission.title}
        </h3>

        <p className="mt-4 font-body text-base font-bold text-(--mission-accent)">
          {mission.tagline}
        </p>

        <p className="mt-3 max-w-md font-body text-sm leading-relaxed text-cream/65 sm:text-base">
          {mission.description}
        </p>
      </div>

      {/* Expanding accent underline */}
      <div
        className="mt-7 h-0.5 w-10 bg-(--mission-accent) transition-[width] duration-500 group-hover:w-full motion-reduce:transition-none"
        aria-hidden="true"
      />
    </motion.article>
  )
}

// Main mission cards component
function MissionCards() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="w-full">

      {/* Section heading */}
      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 12 }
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
        }}
        className="mb-5 flex items-center gap-3"
      >
        <Asterisk
          size={20}
          className="shrink-0 text-lime"
          aria-hidden="true"
        />

        <h3 className="font-mono text-xs uppercase tracking-widest text-lime sm:text-sm">
          OUR CORE DIRECTIVES
        </h3>

        <div
          className="h-px flex-1 bg-cream/20"
          aria-hidden="true"
        />
      </motion.div>

      {/* Responsive mission bento grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {missions.map((mission, index) => (
          <MissionCard
            key={mission.id}
            mission={mission}
            index={index}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>

    </div>
  )
}

export default MissionCards
