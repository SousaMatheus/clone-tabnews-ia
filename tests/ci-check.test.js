import { describe, expect, it, vi } from 'vitest';

describe('Verificação temporária do CI', () => {
  it('deve falhar no ESLint e no Vitest', () => {
    const unusedVariable = 42;
    vi.fn();

    for (const item of []) {
      expect(item).toBeDefined();
    }
  });
});
