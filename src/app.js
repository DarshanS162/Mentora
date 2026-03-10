const express = require("express");
const cors = require("cors");
const { env } = require("./config/env");
const { globalLimiter } = require("./middleware/rateLimiter");
const { errorHandler } = require("./middleware/errorHandler");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const authRoutes = require("./modules/auth/auth.routes");
const studentRoutes = require("./modules/students/students.routes");
const lessonRoutes = require("./modules/lessons/lessons.routes");
const bookingRoutes = require("./modules/bookings/bookings.routes");
const sessionRoutes = require("./modules/sessions/sessions.routes");
const llmRoutes = require("./modules/llm/llm.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(globalLimiter);

if (process.env.NODE_ENV !== "production") {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}


app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use(authRoutes);
app.use(studentRoutes);
app.use(lessonRoutes);
app.use(bookingRoutes);
app.use(sessionRoutes);
app.use(llmRoutes);

app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`Mentora API running on http://localhost:${env.PORT}`);
});

module.exports = app;
