const { prisma } = require("../../config/database");

async function createStudent(req, res, next) {
  try {
    const { full_name, age } = req.body;

    const student = await prisma.student.create({
      data: {
        full_name,
        age,
        parent_id: req.user.userId,
      },
    });

    res.status(201).json({ student });
  } catch (err) {
    next(err);
  }
}

async function listStudents(req, res, next) {
  try {
    const students = await prisma.student.findMany({
      where: { parent_id: req.user.userId },
      orderBy: { created_at: "desc" },
    });

    res.json({ students });
  } catch (err) {
    next(err);
  }
}

module.exports = { createStudent, listStudents };
