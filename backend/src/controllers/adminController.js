
import User from '../models/User.js'
import Event from '../models/Event.js'
import Registration from '../models/Registration.js'
import Team from '../models/Team.js'
import Contact from '../models/Contact.js'
import Pass from '../models/Pass.js'

export async function getDashboard(req, res, next) {
  try {
    const [
      totalStudents,
      totalEvents,
      openEvents,
      totalRegistrations,
      confirmedRegistrations,
      totalTeams,
      totalEnquiries,
      pendingEnquiries,
      totalPasses,
      totalCheckIns,
      revenue,
      recentRegistrations,
    ] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      Event.countDocuments(),
      Event.countDocuments({ status: 'open' }),
      Registration.countDocuments(),
      Registration.countDocuments({ status: 'confirmed' }),
      Team.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({
        status: { $in: ['new', 'in_progress'] },
      }),
      Pass.countDocuments(),
      Pass.countDocuments({ status: 'used' }),
      Registration.aggregate([
        {
          $match: {
            status: 'confirmed',
            paymentStatus: 'paid',
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: '$fee' },
          },
        },
      ]),
      Registration.find()
        .populate('event', 'eventId title category')
        .sort({ createdAt: -1 })
        .limit(5),
    ])

    return res.status(200).json({
      success: true,
      stats: {
        totalStudents,
        totalEvents,
        openEvents,
        totalRegistrations,
        confirmedRegistrations,
        totalTeams,
        totalEnquiries,
        pendingEnquiries,
        totalPasses,
        totalCheckIns,
        totalRevenue: revenue[0]?.total || 0,
        currency: 'INR',
        paymentMode: 'demo',
      },
      recentRegistrations,
    })
  } catch (error) {
    next(error)
  }
}

export async function getStudents(req, res, next) {
  try {
    const students = await User.find({
      role: 'student',
    })
      .select(
        'fullName email phone college department studyYear isActive createdAt'
      )
      .sort({ createdAt: -1 })
      .limit(200)

    return res.status(200).json({
      success: true,
      count: students.length,
      students,
    })
  } catch (error) {
    next(error)
  }
}

export async function getAllEvents(req, res, next) {
  try {
    const events = await Event.find()
      .sort({ eventId: 1 })

    return res.status(200).json({
      success: true,
      count: events.length,
      events,
    })
  } catch (error) {
    next(error)
  }
}

export async function getAllRegistrations(req, res, next) {
  try {
    const registrations = await Registration.find()
      .populate('event', 'eventId title category status')
      .sort({ createdAt: -1 })
      .limit(200)

    const teams = await Team.find({
      registration: {
        $in: registrations.map((item) => item._id),
      },
    })

    const teamMap = new Map(
      teams.map((team) => [
        team.registration.toString(),
        team,
      ])
    )

    return res.status(200).json({
      success: true,
      count: registrations.length,
      registrations: registrations.map((item) => ({
        ...item.toJSON(),
        team: teamMap.get(item._id.toString()) || null,
      })),
    })
  } catch (error) {
    next(error)
  }
}

export async function getAllPasses(req, res, next) {
  try {
    const passes = await Pass.find()
      .populate('event', 'eventId title')
      .populate(
        'registration',
        'registrationId participant teamSize'
      )
      .sort({ createdAt: -1 })
      .limit(200)

    return res.status(200).json({
      success: true,
      count: passes.length,
      passes,
    })
  } catch (error) {
    next(error)
  }
}
