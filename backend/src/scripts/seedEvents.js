
import mongoose from 'mongoose'

import Event from '../models/Event.js'

import {
  connectDatabase,
  disconnectDatabase,
} from '../config/database.js'

import { events } from '../../../frontend/src/data/events.js'

function toPaise(amount) {
  const paise = Math.round(amount * 100)

  if (
    typeof amount !== 'number' ||
    !Number.isSafeInteger(paise) ||
    paise < 0
  ) {
    throw new Error('Invalid monetary amount.')
  }

  return paise
}

function mapEvent(event) {
  return {
    eventId: event.id,
    slug: event.slug,
    title: event.title,
    category: event.category,
    tagline: event.tagline,
    description: event.description,
    participationType: event.participationType,

    teamSize: {
      min: event.teamSize.min,
      max: event.teamSize.max,
    },

    startAt: new Date(
      `${event.date}T${event.time}:00+05:30`
    ),

    duration: event.duration,
    venue: event.venue,
    fee: toPaise(event.fee),
    prizePool: toPaise(event.prizePool),
    capacity: event.capacity,
    registered: 0,
    difficulty: event.difficulty,
    accent: event.accent,
    icon: event.icon,
    featured: event.featured,
    rules: [...event.rules],
    status: 'open',
  }
}

async function seedEvents() {
  let inserted = 0
  let skipped = 0

  try {
    console.log('\nNOVAFEST EVENT DATABASE SEEDING\n')

    // Verify source data before connecting
    if (!Array.isArray(events) || events.length !== 12) {
      throw new Error('Expected exactly 12 source events.')
    }

    const seedData = events.map(mapEvent)

    const eventIds = new Set(
      seedData.map(event => event.eventId)
    )

    const slugs = new Set(
      seedData.map(event => event.slug)
    )

    if (
      eventIds.size !== seedData.length ||
      slugs.size !== seedData.length
    ) {
      throw new Error('Duplicate source identifiers detected.')
    }

    // Validate every event before writing anything
    for (const data of seedData) {
      await new Event(data).validate()
    }

    console.log('[PASS] All 12 source events validated.')

    await connectDatabase()

    // Prevent accidental seeding of another database
    if (mongoose.connection.name !== 'novafest') {
      throw new Error('Unexpected target database.')
    }

    // Ensure event indexes exist
    await Event.init()
    await Event.createIndexes()

    console.log('[PASS] Event indexes ready.\n')

    // Check for conflicting slugs before inserting
    for (const data of seedData) {
      const conflict = await Event.findOne({
        slug: data.slug,
        eventId: { $ne: data.eventId },
      })

      if (conflict) {
        throw new Error(
          `Conflicting slug detected: ${data.slug}`
        )
      }
    }

    // Insert only missing events
    for (const data of seedData) {
      const result = await Event.updateOne(
        { eventId: data.eventId },
        { $setOnInsert: data },
        {
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
          timestamps: false,
        }
      )

      if (result.upsertedCount === 1) {
        inserted++

        // Add timestamps only to the newly inserted event
        const now = new Date()

        await Event.updateOne(
          { _id: result.upsertedId },
          {
            $set: {
              createdAt: now,
              updatedAt: now,
            },
          },
          { timestamps: false }
        )

        console.log(
          `[INSERTED] ${data.eventId} - ${data.title}`
        )
      } else {
        skipped++

        console.log(
          `[SKIPPED] ${data.eventId} - ${data.title}`
        )
      }
    }

    const seededCount = await Event.countDocuments({
      eventId: { $in: [...eventIds] },
    })

    console.log('\n--------------------------------')
    console.log(`Source events: ${seedData.length}`)
    console.log(`Inserted:      ${inserted}`)
    console.log(`Skipped:       ${skipped}`)
    console.log(`Verified:      ${seededCount}`)
    console.log('--------------------------------')

    if (seededCount !== seedData.length) {
      throw new Error('Event count verification failed.')
    }

    console.log('[SUCCESS] Event seeding completed.')

  } catch (error) {
    console.error('[SEED FAILED]', error.name)

    if (error.name === 'ValidationError') {
      console.error(
        'Invalid fields:',
        Object.keys(error.errors).join(', ')
      )
    } else if (!error.name.includes('Mongo')) {
      console.error(error.message)
    }

    process.exitCode = 1

  } finally {
    await disconnectDatabase()
  }
}

await seedEvents()
