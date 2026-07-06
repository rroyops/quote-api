const request = require('supertest');
const createApp = require('../app');

const app = createApp();

describe('GET /health', () => {
  it('returns status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('GET /api/quotes', () => {
  it('returns an array of quotes', async () => {
    const res = await request(app).get('/api/quotes');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('filters by category', async () => {
    const res = await request(app).get('/api/quotes?category=programming');
    expect(res.status).toBe(200);
    res.body.forEach((quote) => {
      expect(quote.category.toLowerCase()).toBe('programming');
    });
  });
});

describe('GET /api/quotes/random', () => {
  it('returns a single quote object', async () => {
    const res = await request(app).get('/api/quotes/random');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('text');
    expect(res.body).toHaveProperty('author');
  });

  it('returns 404 for a category with no quotes', async () => {
    const res = await request(app).get('/api/quotes/random?category=nonexistent');
    expect(res.status).toBe(404);
  });
});

describe('GET /api/quotes/:id', () => {
  it('returns 404 for a missing id', async () => {
    const res = await request(app).get('/api/quotes/999999');
    expect(res.status).toBe(404);
  });
});

describe('POST /api/quotes', () => {
  it('rejects a quote missing required fields', async () => {
    const res = await request(app).post('/api/quotes').send({ text: 'incomplete' });
    expect(res.status).toBe(400);
  });
});
