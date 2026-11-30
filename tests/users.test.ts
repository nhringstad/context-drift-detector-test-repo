import { describe, it, expect } from "vitest";
import { AppError } from "../src/errors/AppError.js";

describe("AppError", () => {
  it("keeps code and status", () => {
    const err = new AppError("INVALID_USER", 400);
    expect(err.code).toBe("INVALID_USER");
    expect(err.status).toBe(400);
  });
});
