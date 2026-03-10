const { prisma } = require("../../config/database");
const { NotFoundError, ForbiddenError, ConflictError } = require("../../utils/errors");

async function createSession(req, res, next) {
  try {
    const { lesson_id, date, topic, summary } = req.body;

    const lesson = await prisma.lesson.findUnique({ where: { id: lesson_id } });
    if (!lesson) {
      throw new NotFoundError("Lesson");
    }
    if (lesson.mentor_id !== req.user.userId) {
      throw new ForbiddenError("You can only create sessions for your own lessons");
    }

    const session = await prisma.session.create({
      data: { lesson_id, date: new Date(date), topic, summary },
    });

    res.status(201).json({ session });
  } catch (err) {
    next(err);
  }
}

async function listSessionsForLesson(req, res, next) {
  try {
    const lessonId = req.params.id;

    const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
    if (!lesson) {
      throw new NotFoundError("Lesson");
    }

    const sessions = await prisma.session.findMany({
      where: { lesson_id: lessonId },
      include: {
        attendees: {
          include: { student: { select: { id: true, full_name: true } } },
        },
      },
      orderBy: { date: "asc" },
    });

    res.json({ sessions });
  } catch (err) {
    next(err);
  }
}

async function joinSession(req, res, next) {
  try {
    const sessionId = req.params.id;
    const { student_id } = req.body;
    const parentId = req.user.userId;

    const session = await prisma.session.findUnique({ where: { id: sessionId } });
    if (!session) {
      throw new NotFoundError("Session");
    }

    const student = await prisma.student.findUnique({ where: { id: student_id } });
    if (!student) {
      throw new NotFoundError("Student");
    }
    if (student.parent_id !== parentId) {
      throw new ForbiddenError("You can only assign your own students to sessions");
    }

    const existing = await prisma.sessionAttendee.findUnique({
      where: { session_id_student_id: { session_id: sessionId, student_id } },
    });
    if (existing) {
      throw new ConflictError("This student has already joined this session");
    }

    const attendee = await prisma.sessionAttendee.create({
      data: { session_id: sessionId, student_id },
      include: {
        student: { select: { id: true, full_name: true } },
        session: { select: { id: true, topic: true, date: true } },
      },
    });

    res.status(201).json({ attendee });
  } catch (err) {
    next(err);
  }
}

module.exports = { createSession, listSessionsForLesson, joinSession };
