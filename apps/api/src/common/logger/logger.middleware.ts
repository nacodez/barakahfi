import { randomUUID } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import type { Logger } from 'pino';

type LoggedRequest = Request & { user?: { sub: string } };

/**
 * One JSON log line per request. Runs as Express middleware, so it also sees requests that
 * guards or the Origin check reject. The id is returned in `x-request-id`, which lets a
 * user's failed request be matched to its log line.
 */
export function requestLogger(logger: Logger) {
  return (req: LoggedRequest, res: Response, next: NextFunction): void => {
    const requestId = randomUUID();
    const start = performance.now();
    // Read now: routers rewrite parts of the URL while handling the request.
    // The query string is left out because it can hold personal data (search text).
    const [path] = req.originalUrl.split('?');
    res.setHeader('x-request-id', requestId);

    // "close" fires for both finished and abandoned requests.
    res.once('close', () => {
      logger.info(
        {
          requestId,
          method: req.method,
          path,
          status: res.statusCode,
          completed: res.writableFinished,
          ms: Math.round(performance.now() - start),
          userId: req.user?.sub ?? null,
        },
        'request',
      );
    });
    next();
  };
}
