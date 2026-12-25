import { env } from '../config/env';

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  gray: '\x1b[90m',
};

function formatLog(level: LogLevel, message: string, data?: unknown): string {
  const timestamp = new Date().toISOString();
  const levelUpper = level.toUpperCase();
  const color = {
    info: colors.blue,
    warn: colors.yellow,
    error: colors.red,
    debug: colors.gray,
  }[level];

  let log = `${color}[${timestamp}] ${levelUpper}${colors.reset} ${message}`;
  if (data) {
    log += ` ${JSON.stringify(data)}`;
  }
  return log;
}

export const logger = {
  info: (message: string, data?: unknown) => {
    console.log(formatLog('info', message, data));
  },
  warn: (message: string, data?: unknown) => {
    console.warn(formatLog('warn', message, data));
  },
  error: (message: string, data?: unknown) => {
    console.error(formatLog('error', message, data));
  },
  debug: (message: string, data?: unknown) => {
    if (env.NODE_ENV === 'development') {
      console.log(formatLog('debug', message, data));
    }
  },
};
