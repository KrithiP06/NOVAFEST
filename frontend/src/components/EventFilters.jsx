
import { motion, useReducedMotion } from 'motion/react'

import {
  Search,
  X,
  LayoutGrid,
  CodeXml,
  Music,
  Gamepad2,
  Palette,
  Trophy,
  RotateCcw,
} from 'lucide-react'

import { categories } from '../data/events'

// Category icon mapping
const categoryIcons = {
  All: LayoutGrid,
  Technical: CodeXml,
  Cultural: Music,
  Gaming: Gamepad2,
  Creative: Palette,
  Sports: Trophy,
}

// Reusable event filter component
function EventFilters({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  resultCount,
  totalCount,
  onReset,
}) {
  const reduceMotion = useReducedMotion()

  const hasActiveFilters =
    searchQuery.length > 0 ||
    activeCategory !== 'All'

  return (
    <div className="w-full space-y-5">

      {/* Search input */}
      <div className="relative">

        <label
          htmlFor="event-search"
          className="sr-only"
        >
          Search festival events
        </label>

        {/* Search icon */}
        <Search
          size={21}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lime"
        />

        {/* Search field */}
        <input
          id="event-search"
          type="text"
          value={searchQuery}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          placeholder="Search events..."
          autoComplete="off"
          spellCheck={false}
          className="w-full border border-cream/20 bg-cream/5 py-4 pl-12 pr-12 font-body text-base text-cream outline-none transition-colors placeholder:text-cream/40 hover:border-cream/40 focus:border-lime focus:ring-1 focus:ring-lime"
        />

        {/* Clear search button */}
        {searchQuery.length > 0 && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear event search"
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer p-2 text-cream/60 transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-lime"
          >
            <X
              size={19}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {/* Category filter buttons */}
      <div
        role="group"
        aria-label="Filter events by category"
        className="flex flex-wrap gap-2 sm:gap-3"
      >
        {categories.map((category) => {
          const CategoryIcon =
            categoryIcons[category] || LayoutGrid

          const isActive =
            activeCategory === category

          return (
            <motion.button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                onCategoryChange(category)
              }
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -2 }
              }
              whileTap={
                reduceMotion
                  ? undefined
                  : { scale: 0.96 }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
              className={`inline-flex cursor-pointer items-center justify-center gap-2 border px-3 py-3 font-mono text-[11px] font-bold uppercase tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime sm:px-5 sm:text-xs ${
                isActive
                  ? 'border-lime bg-lime text-void'
                  : 'border-cream/20 bg-cream/5 text-cream/70 hover:border-lime hover:text-lime'
              }`}
            >
              <CategoryIcon
                size={16}
                className="shrink-0"
                aria-hidden="true"
              />

              {category}
            </motion.button>
          )
        })}
      </div>

      {/* Results counter and reset button */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-cream/15 py-4">

        {/* Dynamic event counter */}
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="font-mono text-[10px] uppercase tracking-wider text-cream/60 sm:text-xs"
        >
          Showing{' '}

          <span className="font-bold text-lime">
            {String(resultCount).padStart(2, '0')}
          </span>

          {' '}of{' '}

          <span className="text-cream">
            {String(totalCount).padStart(2, '0')}
          </span>

          {' '}events
        </p>

        {/* Reset all filters */}
        <button
          type="button"
          onClick={onReset}
          disabled={!hasActiveFilters}
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-cream/60 transition-colors enabled:cursor-pointer enabled:hover:text-lime disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime sm:text-xs"
        >
          <RotateCcw
            size={14}
            aria-hidden="true"
          />

          Reset filters
        </button>
      </div>

    </div>
  )
}

export default EventFilters
