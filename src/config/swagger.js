const swaggerJsdoc = require("swagger-jsdoc");
const { env } = require("./env");

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "Mentora API",
    version: "1.0.0",
    description: "API documentation for the Mentora mentorship platform backend",
  },
  servers: [
    {
      url: `http://localhost:${env.PORT}`,
      description: "Local development server",
    },
  ],
  tags: [
    { name: "Auth", description: "Authentication and user identity" },
    { name: "Students", description: "Student management" },
    { name: "Lessons", description: "Lesson setup and retrieval" },
    { name: "Bookings", description: "Booking management" },
    { name: "Sessions", description: "Live session scheduling and joining" },
    { name: "LLM", description: "LLM-powered operations" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {},
  },
};

const swaggerOptions = {
  definition: swaggerDefinition,
  apis: ["./src/app.js", "./src/modules/**/*.routes.js", "./src/modules/**/*.docs.js"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;

