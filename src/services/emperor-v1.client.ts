import { env } from '../config/env.js';

type RateLimitGroup = 'live' | 'data' | 'pictures';

function getGroupForPath(path: string): RateLimitGroup {
  if (path.endsWith('.png') || path.endsWith('.jpg') || path.includes('/preview')) {
    return 'pictures';
  }
  if (
    path.startsWith('/server') ||
    path.startsWith('/session') ||
    path.startsWith('/players') ||
    path.startsWith('/occupancy') ||
    path.startsWith('/positions') ||
    path.startsWith('/map') ||
    path.startsWith('/events') ||
    path.startsWith('/event')
  ) {
    return 'live';
  }
  return 'data';
}

class EmperorV1Client {
  private backoffUntilByGroup = new Map<RateLimitGroup, number>();

  public get isEnabled(): boolean {
    return Boolean(env.EMPEROR_API_TOKEN && env.EMPEROR_API_TOKEN.trim().length > 0);
  }

  private getApiBase(): string {
    const base = env.EMPEROR_WEB_URL.replace(/\/+$/, '');
    return `${base}/api/v1`;
  }

  private isBackedOff(group: RateLimitGroup): boolean {
    const until = this.backoffUntilByGroup.get(group) || 0;
    return Date.now() < until;
  }

  private handleRateLimitHeaders(group: RateLimitGroup, response: Response): void {
    if (response.status === 429 || response.status === 503) {
      const retryAfterSec = Number(response.headers.get('Retry-After') || '5');
      const waitMs = Math.max(1000, (Number.isFinite(retryAfterSec) ? retryAfterSec : 5) * 1000);
      this.backoffUntilByGroup.set(group, Date.now() + waitMs);
      return;
    }

    const remaining = response.headers.get('X-RateLimit-Remaining');
    if (remaining !== null && Number(remaining) <= 2) {
      const resetSec = Number(response.headers.get('X-RateLimit-Reset') || '5');
      const waitMs = Math.max(1000, (Number.isFinite(resetSec) ? resetSec : 5) * 1000);
      this.backoffUntilByGroup.set(group, Date.now() + waitMs);
    }
  }

  public async fetchJson<T>(path: string, timeoutMs = 5000): Promise<T | null> {
    if (!this.isEnabled) return null;

    const group = getGroupForPath(path);
    if (this.isBackedOff(group)) return null;

    try {
      const response = await fetch(`${this.getApiBase()}${path}`, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${env.EMPEROR_API_TOKEN.trim()}`,
        },
        signal: AbortSignal.timeout(timeoutMs),
      });

      this.handleRateLimitHeaders(group, response);

      if (!response.ok) {
        return null;
      }

      return (await response.json()) as T;
    } catch {
      return null;
    }
  }

  public async fetchBuffer(path: string, timeoutMs = 8000): Promise<{ buffer: Buffer; contentType: string } | null> {
    if (!this.isEnabled) return null;

    const group = getGroupForPath(path);
    if (this.isBackedOff(group)) return null;

    try {
      const response = await fetch(`${this.getApiBase()}${path}`, {
        headers: {
          Authorization: `Bearer ${env.EMPEROR_API_TOKEN.trim()}`,
        },
        signal: AbortSignal.timeout(timeoutMs),
      });

      this.handleRateLimitHeaders(group, response);

      if (!response.ok) {
        return null;
      }

      const arrayBuf = await response.arrayBuffer();
      const contentType = response.headers.get('Content-Type') || 'image/png';
      return { buffer: Buffer.from(arrayBuf), contentType };
    } catch {
      return null;
    }
  }
}

export const emperorV1Client = new EmperorV1Client();
