import type { EngineInfo, EngineResult } from './types';

export interface EngineRequest {
  id: string;
  fen: string;
  level: number;
}

export interface ReviewRequest {
  id: string;
  fen: string;
  movetimeMs: number;
  multipv?: number;
  lane?: 'fast' | 'deep';
}

export interface CoachRequest {
  id: string;
  system: string;
  prompt: string;
  maxTokens?: number;
  temperature?: number;
}

export interface CoachResult {
  /** Coach text written by the local language model, or null on failure. */
  text: string | null;
  error?: string;
}

interface DesktopBridge {
  platform: string;
  /** Read a text asset from the app folder, for example a puzzle chunk. */
  readText?: (relativePath: string) => Promise<string>;
  engine: {
    go(request: EngineRequest): Promise<EngineResult>;
    cancel(id: string): void;
    review(request: ReviewRequest): Promise<EngineResult>;
    cancelReview(id: string, lane?: 'fast' | 'deep'): void;
    onInfo(listener: (info: EngineInfo) => void): void;
  };
  /** Local language model that turns the chess facts into a coach note. */
  coach?: {
    explain(request: CoachRequest): Promise<CoachResult>;
    unload?: () => void;
  };
}

declare global {
  interface Window {
    zet?: DesktopBridge;
  }
}

type Pending = {
  resolve: (result: EngineResult) => void;
  onInfo?: (info: EngineInfo) => void;
};

function engineError(id: string, message: string): EngineResult {
  return { id, bestmove: null, eval: null, aborted: false, error: message };
}

class EngineClient {
  private pending = new Map<string, Pending>();
  private coachPending = new Map<string, (result: CoachResult) => void>();
  private socket: WebSocket | null = null;
  private connecting: Promise<WebSocket> | null = null;
  private readonly desktop = typeof window !== 'undefined' ? window.zet : undefined;

  constructor() {
    if (this.desktop) {
      this.desktop.engine.onInfo((info) => {
        this.pending.get(info.id)?.onInfo?.(info);
      });
    }
  }

  private connect(): Promise<WebSocket> {
    if (this.socket?.readyState === WebSocket.OPEN) return Promise.resolve(this.socket);
    if (this.connecting) return this.connecting;

    const promise = new Promise<WebSocket>((resolve, reject) => {
      const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
      let ws: WebSocket;
      try {
        ws = new WebSocket(`${protocol}://${window.location.host}/engine`);
      } catch {
        reject(new Error('Could not connect to the local engine.'));
        return;
      }

      let settled = false;
      const timer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        try {
          ws.close();
        } catch {
          /* ignore */
        }
        reject(new Error('The local engine is not responding.'));
      }, 6000);

      ws.onopen = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        this.socket = ws;
        resolve(ws);
      };

      ws.onmessage = (event) => this.handleMessage(event.data);

      ws.onerror = () => {
        /* The close handler reports the failure. */
      };

      ws.onclose = () => {
        if (this.socket === ws) this.socket = null;
        if (!settled) {
          settled = true;
          window.clearTimeout(timer);
          reject(new Error('Could not connect to the local engine. Start the app with "npm start".'));
        }
        if (this.pending.size > 0) {
          const waiting = [...this.pending.entries()];
          this.pending.clear();
          for (const [id, entry] of waiting) {
            entry.resolve(engineError(id, 'The connection to the local engine was lost.'));
          }
        }
        if (this.coachPending.size > 0) {
          const waiting = [...this.coachPending.values()];
          this.coachPending.clear();
          for (const resolve of waiting) {
            resolve({ text: null, error: 'The connection to the local engine was lost.' });
          }
        }
      };
    });

    this.connecting = promise;
    const clear = () => {
      if (this.connecting === promise) this.connecting = null;
    };
    promise.then(clear, clear);
    return promise;
  }

  private handleMessage(raw: unknown) {
    if (typeof raw !== 'string') return;
    let message: Record<string, unknown>;
    try {
      message = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return;
    }
    if (!message || typeof message.id !== 'string') return;
    const id = message.id;
    if (message.type === 'coach-result') {
      const waiting = this.coachPending.get(id);
      if (!waiting) return;
      this.coachPending.delete(id);
      waiting({
        text: typeof message.text === 'string' ? message.text : null,
        error: typeof message.error === 'string' ? message.error : undefined,
      });
      return;
    }
    const entry = this.pending.get(id);
    if (!entry) return;

    if (message.type === 'info') {
      entry.onInfo?.(message as unknown as EngineInfo);
      return;
    }

    if (message.type === 'result' || message.type === 'review-result') {
      this.pending.delete(id);
      entry.resolve(message as unknown as EngineResult);
      return;
    }

    if (message.type === 'error') {
      this.pending.delete(id);
      const text =
        typeof message.message === 'string'
          ? message.message
          : typeof message.error === 'string'
            ? message.error
            : 'Unknown engine error.';
      entry.resolve(engineError(id, text));
    }
  }

  async go(request: EngineRequest, onInfo?: (info: EngineInfo) => void): Promise<EngineResult> {
    if (this.desktop) {
      this.pending.set(request.id, { resolve: () => undefined, onInfo });
      try {
        return await this.desktop.engine.go(request);
      } catch (error) {
        return engineError(request.id, error instanceof Error ? error.message : 'Engine error.');
      } finally {
        this.pending.delete(request.id);
      }
    }

    let ws: WebSocket;
    try {
      ws = await this.connect();
    } catch (error) {
      return engineError(request.id, error instanceof Error ? error.message : 'Engine error.');
    }

    return new Promise<EngineResult>((resolve) => {
      this.pending.set(request.id, { resolve, onInfo });
      try {
        ws.send(JSON.stringify({ type: 'go', ...request }));
      } catch {
        this.pending.delete(request.id);
        resolve(engineError(request.id, 'Could not send the search request to the engine.'));
      }
    });
  }

  /** Analyse one position at full strength for the move review. */
  async review(request: ReviewRequest): Promise<EngineResult> {
    const id = request.id;
    if (this.desktop) {
      this.pending.set(id, { resolve: () => undefined });
      try {
        return await this.desktop.engine.review(request);
      } catch (error) {
        return engineError(id, error instanceof Error ? error.message : 'Engine error.');
      } finally {
        this.pending.delete(id);
      }
    }

    let ws: WebSocket;
    try {
      ws = await this.connect();
    } catch (error) {
      return engineError(id, error instanceof Error ? error.message : 'Engine error.');
    }

    return new Promise<EngineResult>((resolve) => {
      this.pending.set(id, { resolve });
      try {
        ws.send(JSON.stringify({ type: 'review', ...request }));
      } catch {
        this.pending.delete(id);
        resolve(engineError(id, 'Could not send the review request to the engine.'));
      }
    });
  }

  /** Let the local coach model write a note from the chess facts. */
  async explain(request: CoachRequest): Promise<CoachResult> {
    const id = request.id;
    if (this.desktop?.coach) {
      try {
        return await this.desktop.coach.explain(request);
      } catch (error) {
        return { text: null, error: error instanceof Error ? error.message : 'Coach error.' };
      }
    }

    let ws: WebSocket;
    try {
      ws = await this.connect();
    } catch (error) {
      return { text: null, error: error instanceof Error ? error.message : 'Coach error.' };
    }

    return new Promise<CoachResult>((resolve) => {
      this.coachPending.set(id, resolve);
      try {
        ws.send(JSON.stringify({ type: 'coach', ...request }));
      } catch {
        this.coachPending.delete(id);
        resolve({ text: null, error: 'Could not reach the local coach.' });
      }
    });
  }

  /** Free the local coach model when the review closes. */
  unloadCoach() {
    if (this.desktop?.coach) {
      this.desktop.coach.unload?.();
      return;
    }
    if (this.socket?.readyState === WebSocket.OPEN) {
      try {
        this.socket.send(JSON.stringify({ type: 'coach-unload' }));
      } catch {
        /* ignore */
      }
    }
  }

  cancel(id: string) {
    this.pending.delete(id);
    if (this.desktop) {
      this.desktop.engine.cancel(id);
      return;
    }
    if (this.socket?.readyState === WebSocket.OPEN) {
      try {
        this.socket.send(JSON.stringify({ type: 'cancel', id }));
      } catch {
        /* ignore */
      }
    }
  }

  cancelReview(id: string, lane: 'fast' | 'deep' = 'fast') {
    if (!this.pending.has(id)) return;
    this.pending.delete(id);
    if (this.desktop) {
      this.desktop.engine.cancelReview(id, lane);
      return;
    }
    if (this.socket?.readyState === WebSocket.OPEN) {
      try {
        this.socket.send(JSON.stringify({ type: 'cancel-review', id, lane }));
      } catch {
        /* ignore */
      }
    }
  }
}

export const engine = new EngineClient();
