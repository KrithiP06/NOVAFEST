
import mongoose from 'mongoose'
import assert from 'node:assert/strict'

import User from '../src/models/User.js'
import Event from '../src/models/Event.js'
import Registration from '../src/models/Registration.js'
import Team from '../src/models/Team.js'
import Contact from '../src/models/Contact.js'
import Pass from '../src/models/Pass.js'

import {
  connectDatabase,
  disconnectDatabase,
} from '../src/config/database.js'

import { events } from '../../frontend/src/data/events.js'

const models = [
  User,
  Event,
  Registration,
  Team,
  Contact,
  Pass,
]

let passed = 0
let failed = 0

async function test(name, callback) {
  try {
    await callback()
    passed++
    console.log(`[PASS] ${name}`)
  } catch (error) {
    failed++
    console.error(`[FAIL] ${name}: ${error.name}`)
  }
}

async function verifyDatabase() {
  try {
    console.log('\nNOVAFEST FINAL DATABASE VERIFICATION\n')

    // Protect against an unintended database target
    assert.equal(
      process.env.MONGODB_DB_NAME || 'novafest',
      'novafest'
    )

    // Prevent automatic index creation before target verification
    mongoose.set('autoIndex', false)
    mongoose.set('autoCreate', false)

    await connectDatabase()

    assert.equal(mongoose.connection.name, 'novafest')

    await test('Database connection healthy', async () => {
      const result = await mongoose.connection.db
        .admin()
        .ping()

      assert.equal(result.ok, 1)
    })

    await test('Correct database selected', async () => {
      assert.equal(mongoose.connection.name, 'novafest')
    })

    // Ensure collections and indexes exist
    for (const Model of models) {
      await Model.createCollection()
      await Model.createIndexes()
    }

    const collections = await mongoose.connection.db
      .listCollections({}, { nameOnly: true })
      .toArray()

    const collectionNames = collections.map(
      collection => collection.name
    )

    for (const Model of models) {
      await test(
        `${Model.modelName} collection exists`,
        async () => {
          assert.ok(
            collectionNames.includes(Model.collection.name)
          )
        }
      )

      await test(
        `${Model.modelName} indexes verified`,
        async () => {
          const indexes = await Model.collection.indexes()

          for (const [keys, options] of Model.schema.indexes()) {
            const match = indexes.find(index =>
              JSON.stringify(index.key) ===
              JSON.stringify(keys)
            )

            assert.ok(match)

            if (options.unique) {
              assert.equal(match.unique, true)
            }

            if (options.partialFilterExpression) {
              assert.deepEqual(
                match.partialFilterExpression,
                options.partialFilterExpression
              )
            }
          }
        }
      )
    }

    // Verify seeded event data
    const storedEvents = await Event.find()
      .sort({ eventId: 1 })

    await test('Exactly 12 events available', async () => {
      assert.equal(storedEvents.length, 12)
      assert.equal(events.length, 12)
    })

    await test('Event identifiers unique', async () => {
      const ids = storedEvents.map(event => event.eventId)
      assert.equal(new Set(ids).size, 12)
    })

    await test('Event slugs unique', async () => {
      const slugs = storedEvents.map(event => event.slug)
      assert.equal(new Set(slugs).size, 12)
    })

    await test('All stored events pass schema validation', async () => {
      for (const event of storedEvents) {
        await event.validate()
      }
    })

    await test('Event details match frontend source', async () => {
      const fields = [
        'slug',
        'title',
        'category',
        'tagline',
        'description',
        'participationType',
        'duration',
        'venue',
        'capacity',
        'difficulty',
        'accent',
        'icon',
        'featured',
      ]

      for (const source of events) {
        const stored = storedEvents.find(
          event => event.eventId === source.id
        )

        assert.ok(stored)

        for (const field of fields) {
          assert.equal(stored[field], source[field])
        }
      }
    })

    await test('Event rules preserved', async () => {
      for (const source of events) {
        const stored = storedEvents.find(
          event => event.eventId === source.id
        )

        assert.deepEqual(
          [...stored.rules],
          source.rules
        )
      }
    })

    await test('Team size limits preserved', async () => {
      for (const source of events) {
        const stored = storedEvents.find(
          event => event.eventId === source.id
        )

        assert.equal(stored.teamSize.min, source.teamSize.min)
        assert.equal(stored.teamSize.max, source.teamSize.max)
      }
    })

    await test('Registration fees converted correctly', async () => {
      for (const source of events) {
        const stored = storedEvents.find(
          event => event.eventId === source.id
        )

        assert.equal(
          stored.fee,
          Math.round(source.fee * 100)
        )
      }
    })

    await test('Prize pools converted correctly', async () => {
      for (const source of events) {
        const stored = storedEvents.find(
          event => event.eventId === source.id
        )

        assert.equal(
          stored.prizePool,
          Math.round(source.prizePool * 100)
        )
      }
    })

    await test('Event schedules converted correctly', async () => {
      for (const source of events) {
        const stored = storedEvents.find(
          event => event.eventId === source.id
        )

        const expected = new Date(
          `${source.date}T${source.time}:00+05:30`
        )

        assert.equal(
          stored.startAt.getTime(),
          expected.getTime()
        )
      }
    })

    await test('Category distribution correct', async () => {
      const expected = {
        Technical: 3,
        Cultural: 3,
        Gaming: 2,
        Creative: 2,
        Sports: 2,
      }

      for (const [category, count] of Object.entries(expected)) {
        assert.equal(
          storedEvents.filter(
            event => event.category === category
          ).length,
          count
        )
      }
    })

    await test('Event timestamps available', async () => {
      for (const event of storedEvents) {
        assert.ok(event.createdAt instanceof Date)
        assert.ok(event.updatedAt instanceof Date)
      }
    })

    await test('All events open for development', async () => {
      assert.ok(
        storedEvents.every(event => event.status === 'open')
      )
    })

    await test('Registration counts initialized', async () => {
      assert.ok(
        storedEvents.every(event => event.registered === 0)
      )
    })

    await test('Available slots calculated correctly', async () => {
      assert.ok(
        storedEvents.every(
          event => event.availableSlots === event.capacity
        )
      )
    })

    // Verify clean application collections
    for (const Model of [User, Registration, Team, Contact, Pass]) {
      await test(
        `${Model.modelName} collection contains no test records or other documents`,
        async () => {
          assert.equal(await Model.countDocuments(), 0)
        }
      )
    }

    console.log('\nCOLLECTION SUMMARY\n')

    for (const Model of models) {
      const count = await Model.countDocuments()
      const indexes = await Model.collection.indexes()

      console.log(
        `${Model.collection.name}: ${count} documents, ${indexes.length} indexes`
      )
    }

  } catch (error) {
    failed++

    console.error('[FATAL]', {
      name: error.name,
      code: error.code,
      codeName: error.codeName,
    })

  } finally {
    await disconnectDatabase()

    console.log('\n--------------------------------')
    console.log(`Passed: ${passed}`)
    console.log(`Failed: ${failed}`)
    console.log(`Total:  ${passed + failed}`)
    console.log('--------------------------------')

    if (failed > 0) {
      process.exitCode = 1
    } else {
      console.log('[SUCCESS] Database verification completed.')
    }
  }
}

await verifyDatabase()
