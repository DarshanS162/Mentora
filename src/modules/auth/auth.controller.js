const bcrypt = require("bcrypt");
const { prisma } = require("../../config/database");
const { signToken } = require("../../utils/jwt");
const { ConflictError, UnauthorizedError } = require("../../utils/errors");

const SALT_ROUNDS = 12;

async function signup(req, res, next) {
  try {
    const { email, password, full_name, role } = req.body;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new ConflictError("Email is already registered");
    }

    const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await prisma.user.create({
      data: { email, password_hash, full_name, role },
      select: { id: true, email: true, full_name: true, role: true, created_at: true },
    });

    const token = signToken({ userId: user.id, role: user.role });

    res.status(201).json({ user, token });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const token = signToken({ userId: user.id, role: user.role });

    res.json({
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
      },
      token,
    });
  } catch (err) {
    next(err);
  }
}

async function me(req, res, next) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: { id: true, email: true, full_name: true, role: true, created_at: true },
    });

    if (!user) {
      throw new UnauthorizedError("User no longer exists");
    }

    res.json({ user });
  } catch (err) {
    next(err);
  }
}

module.exports = { signup, login, me };
