
import { motion, useReducedMotion } from 'motion/react'

import {
  Mail,
  Phone,
  MapPin,
  Share2,
  ArrowUpRight,
  Asterisk,
} from 'lucide-react'

import { contactChannels } from '../data/contact'

// Map data icon names to Lucide components
const channelIcons = {
  mail: Mail,
  phone: Phone,
  'map-pin': MapPin,
  'share-2': Share2,
}

function ChannelContent({ channel, isConfigured }) {
  const Icon = channelIcons[channel.icon] || Mail

  return (
    <>
      {/* Channel icon */}
      <div
        className={`flex size-12 shrink-0 items-center justify-center
          border border-lime/30 bg-lime/5 text-lime
          sm:size-14
          ${
            isConfigured
              ? 'motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110'
              : ''
          }`}
      >
        <Icon
          size={23}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </div>

      {/* Channel information */}
      <div className="min-w-0 flex-1">
        <h3 className="font-body text-base font-bold text-cream sm:text-lg">
          {channel.title}
        </h3>

        <p className="mt-0.5 text-sm text-cream/60">
          {channel.description}
        </p>

        <p
          className={`mt-1 wrap-break-word font-mono text-xs leading-relaxed
            ${
              isConfigured
                ? 'text-lime'
                : 'text-cream/60'
            }`}
        >
          {channel.value || channel.placeholder}
        </p>
      </div>

      {/* Arrow appears only for configured links */}
      {isConfigured && (
        <ArrowUpRight
          size={20}
          strokeWidth={1.7}
          className="shrink-0 text-lime motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
          aria-hidden="true"
        />
      )}
    </>
  )
}

function ChannelRow({
  channel,
  index,
  reduceMotion,
}) {
  const isConfigured = Boolean(channel.href)

  const baseClasses =
    'group flex w-full min-w-0 items-center gap-3 border border-cream/15 bg-cream/3 p-3 sm:gap-4 sm:p-4'

  return (
    <motion.li
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 16,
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
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : index * 0.08,
        ease: 'easeOut',
      }}
      className="min-w-0"
    >
      {isConfigured ? (
        // Active communication channel
        <motion.a
          href={channel.href}
          target={
            channel.external
              ? '_blank'
              : undefined
          }
          rel={
            channel.external
              ? 'noopener noreferrer'
              : undefined
          }
          whileHover={
            reduceMotion
              ? undefined
              : {
                  x: 3,
                }
          }
          whileTap={
            reduceMotion
              ? undefined
              : {
                  scale: 0.99,
                }
          }
          className={`${baseClasses}
            cursor-pointer
            transition-colors duration-300
            hover:border-lime/60
            hover:bg-lime/5
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-lime
            motion-reduce:transition-none`}
        >
          <ChannelContent
            channel={channel}
            isConfigured={isConfigured}
          />

          {channel.external && (
            <span className="sr-only">
              Opens in a new tab
            </span>
          )}
        </motion.a>
      ) : (
        // Information-only row until details are available
        <div className={baseClasses}>
          <ChannelContent
            channel={channel}
            isConfigured={isConfigured}
          />
        </div>
      )}
    </motion.li>
  )
}

function ContactChannels() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="w-full min-w-0">
      {/* Section label */}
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
          duration: reduceMotion ? 0 : 0.45,
        }}
        className="mb-5 flex items-center gap-3"
      >
        <Asterisk
          size={19}
          strokeWidth={2}
          className="shrink-0 text-lime"
          aria-hidden="true"
        />

        <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-lime">
          Communication channels
        </h3>

        <div
          className="h-px flex-1 bg-cream/20"
          aria-hidden="true"
        />
      </motion.div>

      {/* Communication channel rows */}
      <ul
        aria-label="Festival contact channels"
        className="flex flex-col gap-3"
      >
        {contactChannels.map((channel, index) => (
          <ChannelRow
            key={channel.id}
            channel={channel}
            index={index}
            reduceMotion={reduceMotion}
          />
        ))}
      </ul>
    </div>
  )
}

export default ContactChannels
