import { describe, expect, inject, it } from 'vitest';

describe('Páginas da aplicação', () => {
  const baseUrl = inject('baseUrl');

  it('deve retornar status 200 e exibir "Em construção" na home', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);

    expect(response.status).toBe(200);
    expect(mainMatch?.[1]).toContain('Em construção');
  });

  it('deve retornar status 404 para um endereço que não existe', async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);
    await response.body?.cancel().catch(() => {});

    expect(response.status).toBe(404);
  });
});
