
import mongoose from 'mongoose'
import { randomUUID } from 'node:crypto'
import assert from 'node:assert/strict'

import User from '../src/models/User.js'
import Event from '../src/models/Event.js'
import Registration from '../src/models/Registration.js'
import Team from '../src/models/Team.js'
import Contact from '../src/models/Contact.js'
import Pass from '../src/models/Pass.js'

const testDatabase = `novafest_test_${randomUUID().replaceAll('-', '').slice(0, 23)}`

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

async function expectDuplicate(callback) {
  await assert.rejects(
    callback,
    error => error.code === 11000
  )
}

async function run() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is missing.')
    }

    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: testDatabase,
      serverSelectionTimeoutMS: 10000,
      autoIndex: false,
    })

    assert.equal(
      mongoose.connection.name,
      testDatabase
    )

    console.log('\nNOVAFEST MODEL INTEGRATION TESTS')
    console.log('Connected to isolated test database.\n')

    // Create collections and declared indexes
    for (const Model of models) {
      await Model.createCollection()
      await Model.createIndexes()
    }

    for (const Model of models) {
      await test(
        `${Model.modelName} collection and indexes`,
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

    // USER TESTS

    const password = 'NovaTestPassword123!'

    const participant = {
      fullName: 'Test Student',
      email: 'student@example.com',
      phone: '9876543210',
      college: 'Test College',
      department: 'Computer Science',
      studyYear: '3',
    }

    const student = await User.create({
      ...participant,
      password,
    })

    const admin = await User.create({
      fullName: 'Test Administrator',
      email: 'admin@example.com',
      password: 'AdminTestPassword123!',
      role: 'admin',
    })

    await test('User persistence', async () => {
      const stored = await User.findById(student._id)
      assert.ok(stored)
      assert.equal(stored.email, participant.email)
    })

    await test('Password securely hashed', async () => {
      const stored = await User.findById(student._id)
        .select('+password')

      assert.notEqual(stored.password, password)
      assert.match(stored.password, /^\$2[aby]\$12\$/)
    })

    await test('Correct password accepted', async () => {
      const stored = await User.findById(student._id)
        .select('+password')

      assert.equal(
        await stored.comparePassword(password),
        true
      )
    })

    await test('Incorrect password rejected', async () => {
      const stored = await User.findById(student._id)
        .select('+password')

      assert.equal(
        await stored.comparePassword('WrongPassword'),
        false
      )
    })

    await test('Password excluded from normal queries', async () => {
      const stored = await User.findById(student._id)
      assert.equal(stored.password, undefined)
    })

    await test('Duplicate email rejected', async () => {
      await expectDuplicate(() =>
        User.create({
          ...participant,
          email: 'STUDENT@example.com',
          password,
        })
      )
    })

    await test('Password not rehashed unnecessarily', async () => {
      const stored = await User.findById(student._id)
        .select('+password')

      const originalHash = stored.password

      stored.fullName = 'Updated Test Student'
      await stored.save()

      assert.equal(stored.password, originalHash)
    })

    await test('Password change securely handled', async () => {
      const stored = await User.findById(student._id)
        .select('+password')

      const newPassword = 'UpdatedNovaPassword123!'

      stored.password = newPassword
      await stored.save()

      assert.equal(
        await stored.comparePassword(newPassword),
        true
      )

      assert.equal(
        await stored.comparePassword(password),
        false
      )

      assert.ok(stored.passwordChangedAt instanceof Date)
    })

    // EVENT TESTS

    const eventData = {
      eventId: 'EVT999',
      slug: 'integration-test-event',
      title: 'Integration Test Event',
      category: 'Technical',
      tagline: 'Test event',
      description: 'Temporary database integration event.',
      participationType: 'Team',
      teamSize: { min: 2, max: 4 },
      startAt: new Date('2026-12-25T10:30:00+05:30'),
      duration: '2 hours',
      venue: 'Test Venue',
      fee: 10000,
      prizePool: 500000,
      capacity: 10,
      registered: 0,
      difficulty: 'Intermediate',
      accent: '#C6F432',
      icon: 'code',
      featured: false,
      rules: ['Follow test event instructions.'],
      status: 'open',
    }

    const event = await Event.create(eventData)

    await test('Event persistence', async () => {
      const stored = await Event.findById(event._id)

      assert.equal(stored.eventId, 'EVT999')
      assert.equal(stored.availableSlots, 10)
      assert.equal(stored.isRegistrationOpen, true)
    })

    await test('Duplicate event ID rejected', async () => {
      await expectDuplicate(() =>
        Event.create({
          ...eventData,
          slug: 'different-test-slug',
        })
      )
    })

    await test('Duplicate event slug rejected', async () => {
      await expectDuplicate(() =>
        Event.create({
          ...eventData,
          eventId: 'EVT998',
        })
      )
    })

    // REGISTRATION TESTS

    const registrationData = {
      user: student._id,
      event: event._id,
      participationType: 'Team',
      participant,
      teamSize: 2,
      fee: event.fee,
      acceptedRules: true,
    }

    const registration = await Registration.create(
      registrationData
    )

    await test('Registration persistence', async () => {
      const stored = await Registration.findById(
        registration._id
      )

      assert.equal(stored.status, 'pending')
      assert.equal(stored.paymentStatus, 'pending')
    })

    await test('Registration references populated', async () => {
      const stored = await Registration.findById(
        registration._id
      )
        .populate('user')
        .populate('event')

      assert.equal(stored.user.email, participant.email)
      assert.equal(stored.event.eventId, event.eventId)
      assert.equal(stored.user.password, undefined)
    })

    await test('Duplicate active registration rejected', async () => {
      await expectDuplicate(() =>
        Registration.create(registrationData)
      )
    })

    await test('Cancelled registration history permitted', async () => {
      const cancelled = await Registration.create({
        ...registrationData,
        status: 'cancelled',
        cancelledAt: new Date(),
      })

      assert.equal(cancelled.status, 'cancelled')
    })

    await test('Registration confirmation persisted', async () => {
      registration.paymentStatus = 'paid'
      registration.paymentReference = 'TEST-PAYMENT-001'
      registration.status = 'confirmed'
      registration.confirmedAt = new Date()

      await registration.save()

      const stored = await Registration.findById(
        registration._id
      )

      assert.equal(stored.isPassEligible, true)
    })

    // TEAM TESTS

    const teamData = {
      registration: registration._id,
      event: event._id,
      leader: student._id,
      leaderDetails: participant,
      teamName: 'Integration Test Team',
      teamSize: 2,
      members: [
        {
          ...participant,
          fullName: 'Test Member',
          email: 'member@example.com',
          phone: '9876543211',
        },
      ],
    }

    const team = await Team.create(teamData)

    await test('Team persistence', async () => {
      const stored = await Team.findById(team._id)

      assert.equal(stored.totalParticipants, 2)
      assert.equal(stored.isComplete, true)
    })

    await test('Duplicate team registration rejected', async () => {
      await expectDuplicate(() =>
        Team.create(teamData)
      )
    })

    // CONTACT TESTS

    const contact = await Contact.create({
      name: 'Test Visitor',
      email: 'visitor@example.com',
      enquiryType: 'registration',
      message: 'Temporary integration test enquiry.',
      adminNotes: 'Private integration test note.',
    })

    await test('Contact persistence', async () => {
      const stored = await Contact.findById(contact._id)

      assert.equal(stored.status, 'new')
      assert.equal(stored.priority, 'normal')
    })

    await test('Private admin notes excluded', async () => {
      const stored = await Contact.findById(contact._id)
      assert.equal(stored.adminNotes, undefined)

      const authorized = await Contact.findById(contact._id)
        .select('+adminNotes')

      assert.equal(
        authorized.adminNotes,
        'Private integration test note.'
      )

      assert.equal(
        'adminNotes' in authorized.toJSON(),
        false
      )
    })

    await test('Contact resolution persisted', async () => {
      contact.assignedTo = admin._id
      contact.status = 'resolved'
      contact.resolvedAt = new Date()
      contact.resolvedBy = admin._id

      await contact.save()

      const stored = await Contact.findById(contact._id)
      assert.equal(stored.isResolved, true)
    })

    // QR PASS TESTS

    const token = Pass.generateToken()

    const passData = {
      registration: registration._id,
      user: student._id,
      event: event._id,
      tokenHash: Pass.hashToken(token),
      expiresAt: new Date(Date.now() + 3600000),
    }

    const pass = await Pass.create(passData)

    await test('QR pass persistence', async () => {
      const stored = await Pass.findById(pass._id)
      assert.equal(stored.isValid, true)
    })

    await test('QR token hash lookup', async () => {
      const stored = await Pass.findOne({
        tokenHash: Pass.hashToken(token),
      }).select('+tokenHash')

      assert.ok(stored)
      assert.equal(stored.tokenHash, passData.tokenHash)
      assert.notEqual(stored.tokenHash, token)
    })

    await test('QR token hash excluded', async () => {
      const stored = await Pass.findById(pass._id)
      assert.equal(stored.tokenHash, undefined)
    })

    await test('Duplicate pass registration rejected', async () => {
      await expectDuplicate(() =>
        Pass.create({
          ...passData,
          tokenHash: Pass.hashToken(Pass.generateToken()),
        })
      )
    })

    await test('Duplicate QR token hash rejected', async () => {
      await expectDuplicate(() =>
        Pass.create({
          ...passData,
          registration: new mongoose.Types.ObjectId(),
        })
      )
    })

    await test('QR check-in persisted', async () => {
      pass.status = 'used'
      pass.checkedInAt = new Date()
      pass.checkedInBy = admin._id

      await pass.save()

      const stored = await Pass.findById(pass._id)

      assert.equal(stored.status, 'used')
      assert.equal(stored.isValid, false)
    })

    // TIMESTAMP TEST

    await test('Automatic timestamps available', async () => {
      const documents = [
        student,
        event,
        registration,
        team,
        contact,
        pass,
      ]

      for (const document of documents) {
        assert.ok(document.createdAt instanceof Date)
        assert.ok(document.updatedAt instanceof Date)
      }
    })

  } catch (error) {
    failed++
    console.error('[FATAL]', {
  name: error.name,
  code: error.code,
  codeName: error.codeName,
  message: error.message,
})
  } finally {
    try {
      // Only remove this run's isolated test database
      if (
        mongoose.connection.readyState === 1 &&
        mongoose.connection.name === testDatabase &&
        /^novafest_test_[a-f0-9]{23}$/.test(testDatabase)
      ) {
        await mongoose.connection.dropDatabase()
        console.log('\n[CLEANUP] Temporary database removed.')
      }
    } catch (error) {
      failed++
      console.error('[CLEANUP FAILED]', {
  name: error.name,
  code: error.code,
  codeName: error.codeName,
  message: error.message,
})
      console.error('Temporary database:', testDatabase)
    } finally {
      await mongoose.disconnect()
    }

    console.log('\n--------------------------------')
    console.log(`Passed: ${passed}`)
    console.log(`Failed: ${failed}`)
    console.log(`Total:  ${passed + failed}`)
    console.log('--------------------------------')

    if (failed > 0) {
      process.exitCode = 1
    }
  }
}

await run()
