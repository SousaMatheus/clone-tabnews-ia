import { describe, expect, inject, it } from 'vitest';

describe('GET /api/v1/status', () => {
  const baseUrl = inject('baseUrl');

  it('deve retornar status 200 com data/hora atual e informações do banco de dados', async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    expect(response.status).toBe(200);

    const responseBody = await response.json();

    const parsedUpdatedAt = new Date(responseBody.updated_at).toISOString();
    expect(responseBody.updated_at).toEqual(parsedUpdatedAt);

    expect(responseBody.dependencies.database.version).toEqual('19.0');
    expect(responseBody.dependencies.database.max_connections).toEqual(100);
    expect(responseBody.dependencies.database.opened_connections).toEqual(1);
  });

  it('deve testar sem expect de propósito', async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
