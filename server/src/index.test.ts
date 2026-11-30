import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from './index.js';

describe('Express Server', () => {
  it('responds with 200 on /health', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.app).toBe('Seva');
  });
});
