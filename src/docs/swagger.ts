import { Express } from "express";
import swaggerUi from "swagger-ui-express";

// یک داک ساده و مینیمال (OpenAPI 3)
const spec = {
  openapi: "3.0.0",
  info: {
    title: "eCommerce API",
    version: "1.0.0",
  },
  servers: [{ url: "http://localhost:3000/api" }],
  paths: {
    "/users": {
      get: {
        summary: "List users",
        responses: { "200": { description: "OK" } },
      },
      post: {
        summary: "Create user",
        responses: { "201": { description: "Created" } },
      },
    },
    "/users/{id}": {
      get: {
        summary: "Get user",
        responses: {
          "200": { description: "OK" },
          "404": { description: "Not Found" },
        },
      },
      put: {
        summary: "Update user",
        responses: { "200": { description: "OK" } },
      },
      delete: {
        summary: "Delete user",
        responses: { "204": { description: "No Content" } },
      },
    },
    "/categories": {
      get: {
        summary: "List categories",
        responses: { "200": { description: "OK" } },
      },
      post: {
        summary: "Create category",
        responses: { "201": { description: "Created" } },
      },
    },
    "/products": {
      get: {
        summary: "List products",
        responses: { "200": { description: "OK" } },
      },
      post: {
        summary: "Create product",
        responses: { "201": { description: "Created" } },
      },
    },
    "/orders": {
      get: {
        summary: "List orders",
        responses: { "200": { description: "OK" } },
      },
      post: {
        summary: "Create order",
        responses: { "201": { description: "Created" } },
      },
    },
  },
} as const;

export function mountSwagger(app: Express) {
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(spec));
  console.log("📚 Swagger UI at /docs");
}
