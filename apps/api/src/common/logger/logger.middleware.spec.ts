import { EventEmitter } from 'node:events';
import type { Request, Response } from 'express';
import { pino } from 'pino';
import { requestLogger } from './logger.middleware';

function run(url: string, { status = 200, finished = true, userId = '' } = {}) {
  const lines: string[] = [];
  const logger = pino({ level: 'info' }, { write: (line: string) => lines.push(line) });
  const headers: Record<string, string> = {};
  const req = { method: 'GET', originalUrl: url, user: userId ? { sub: userId } : undefined };
  const res = Object.assign(new EventEmitter(), {
    statusCode: status,
    writableFinished: finished,
    setHeader: (name: string, value: string) => (headers[name] = value),
  });
  const next = vi.fn();

  requestLogger(logger)(req as unknown as Request, res as unknown as Response, next);
  expect(next).toHaveBeenCalledOnce();
  expect(lines).toHaveLength(0); // nothing until the response is over
  res.emit('close');

  return { lines: lines.map((l) => JSON.parse(l) as Record<string, unknown>), headers };
}

describe('requestLogger', () => {
  it('writes one line whose id matches the x-request-id header', () => {
    const { lines, headers } = run('/api/v1/accounts', { userId: 'user-1' });
    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatchObject({
      requestId: headers['x-request-id'],
      method: 'GET',
      path: '/api/v1/accounts',
      status: 200,
      completed: true,
      userId: 'user-1',
    });
  });

  it('leaves the query string out', () => {
    const { lines } = run('/api/v1/transactions?search=private');
    expect(lines[0]?.path).toBe('/api/v1/transactions');
    expect(JSON.stringify(lines[0])).not.toContain('private');
  });

  it('records rejected and abandoned requests', () => {
    const { lines } = run('/api/v1/accounts', { status: 401, finished: false });
    expect(lines[0]).toMatchObject({ status: 401, completed: false, userId: null });
  });
});
