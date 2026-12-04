
const request = require("supertest");
const { app, db } = require("../app");

describe("Student Management API", () => {

  // Test 1: Get all students
  test("GET /api/students should return students", async () => {

    const response = await request(app)
      .get("/api/students");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);

  });

  // Test 2: Reject empty student data
  test("POST /api/students should reject empty data", async () => {

    const response = await request(app)
      .post("/api/students")
      .send({});

    expect(response.status).toBe(400);

    expect(response.body.error).toBe(
      "Name, email, and age are required"
    );

  });

  // Close database connection after tests
  afterAll(async () => {
    await db.end();
  });

});

