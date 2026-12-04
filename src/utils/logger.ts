type LogLevel = 'info' | 'warn' | 'error';

export interface LogEntry {
  level: LogLevel;
  scope: string;
  message: string;
  timestamp: string;
  meta?: Record<string, unknown>;
}

const MAX_RECENT_LOGS = 50;
const recentLogs: LogEntry[] = [];

function emit(level: LogLevel, scope: string, message: string, meta?: Record<string, unknown>): void {
  const entry: LogEntry = {
    level,
    scope,
    message,
    timestamp: new Date().toISOString(),
    meta,
  };

  recentLogs.push(entry);
  if (recentLogs.length > MAX_RECENT_LOGS) {
    recentLogs.shift();
  }

  if (import.meta.env.DEV) {
    const fn = level === 'error' ? console.error : level === 'warn' ? console.warn : console.info;
    fn(`[${entry.scope}] ${entry.message}`, meta ?? '');
  }
}

export const logger = {
  info: (scope: string, message: string, meta?: Record<string, unknown>) => emit('info', scope, message, meta),
  warn: (scope: string, message: string, meta?: Record<string, unknown>) => emit('warn', scope, message, meta),
  error: (scope: string, message: string, meta?: Record<string, unknown>) => emit('error', scope, message, meta),
  getRecentLogs: (): readonly LogEntry[] => recentLogs,
};
