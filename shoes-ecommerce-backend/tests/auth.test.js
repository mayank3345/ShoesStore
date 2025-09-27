const request = require("supertest");
const app = require("../../server"); // adjust if exporting app separately

describe("Auth", () => {
  it("should respond health", async () => {
    const res = await request("http://localhost:5000").get("/");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});
