import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna a data atual e o status do banco de dados", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();
    expect(body);

    expect(response.status).toBe(200);

    const parsedUpdatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toBe(parsedUpdatedAt);

    expect(body.dependencies.database.version).toBe("18.0");
    expect(body.dependencies.database.max_connections).toBe(100);
    expect(body.dependencies.database.opened_connections).toBe(1);
  });
});
