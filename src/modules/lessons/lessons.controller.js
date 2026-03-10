const { prisma } = require("../../config/database");
const { NotFoundError } = require("../../utils/errors");

async function createLesson(req, res, next) {
  try {
    const { title, description } = req.body;

    const lesson = await prisma.lesson.create({
      data: {
        title,
        description,
        mentor_id: req.user.userId,
      },
    });

    res.status(201).json({ lesson });
  } catch (err) {
    next(err);
  }
}

async function listLessons(_req, res, next) {
  try {
    const lessons = await prisma.lesson.findMany({
      include: {
        mentor: { select: { id: true, full_name: true, email: true } },
      },
      orderBy: { created_at: "desc" },
    });

    res.json({ lessons });
  } catch (err) {
    next(err);
  }
}

async function getLesson(req, res, next) {
  try {
    const lesson = await prisma.lesson.findUnique({
      where: { id: req.params.id },
      include: {
        mentor: { select: { id: true, full_name: true, email: true } },
        sessions: { orderBy: { date: "asc" } },
      },
    });

    if (!lesson) {
      throw new NotFoundError("Lesson");
    }

    res.json({ lesson });
  } catch (err) {
    next(err);
  }
}

module.exports = { createLesson, listLessons, getLesson };
