const { prisma } = require("../../config/database");
const { NotFoundError, ForbiddenError, ConflictError } = require("../../utils/errors");

async function createBooking(req, res, next) {
  try {
    const { student_id, lesson_id } = req.body;
    const parentId = req.user.userId;

    const student = await prisma.student.findUnique({ where: { id: student_id } });
    if (!student) {
      throw new NotFoundError("Student");
    }
    if (student.parent_id !== parentId) {
      throw new ForbiddenError("You can only book lessons for your own students");
    }

    const lesson = await prisma.lesson.findUnique({ where: { id: lesson_id } });
    if (!lesson) {
      throw new NotFoundError("Lesson");
    }

    const existing = await prisma.booking.findUnique({
      where: { student_id_lesson_id: { student_id, lesson_id } },
    });
    if (existing) {
      throw new ConflictError("This student is already booked for this lesson");
    }

    const booking = await prisma.booking.create({
      data: { student_id, lesson_id, booked_by: parentId },
      include: {
        student: { select: { id: true, full_name: true } },
        lesson: { select: { id: true, title: true } },
      },
    });

    res.status(201).json({ booking });
  } catch (err) {
    next(err);
  }
}

async function listBookings(req, res, next) {
  try {
    const bookings = await prisma.booking.findMany({
      where: { booked_by: req.user.userId },
      include: {
        student: { select: { id: true, full_name: true } },
        lesson: {
          select: {
            id: true,
            title: true,
            mentor: { select: { id: true, full_name: true } },
          },
        },
      },
      orderBy: { created_at: "desc" },
    });

    res.json({ bookings });
  } catch (err) {
    next(err);
  }
}

module.exports = { createBooking, listBookings };
