/**
 * Logging utilities for consistent error tracking and debugging
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, any>;
  error?: Error;
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === 'development';

  private formatLog(entry: LogEntry): string {
    const { level, message, timestamp, context, error } = entry;
    const contextStr = context ? ` ${JSON.stringify(context)}` : '';
    const errorStr = error ? ` ${error.message}` : '';
    return `[${timestamp}] ${level.toUpperCase()}: ${message}${contextStr}${errorStr}`;
  }

  private createLogEntry(level: LogLevel, message: string, context?: Record<string, any>, error?: Error): LogEntry {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
      error,
    };
  }

  private log(entry: LogEntry) {
    const formattedLog = this.formatLog(entry);

    switch (entry.level) {
      case 'debug':
        if (this.isDevelopment) console.debug(formattedLog);
        break;
      case 'info':
        console.log(formattedLog);
        break;
      case 'warn':
        console.warn(formattedLog);
        break;
      case 'error':
        console.error(formattedLog, entry.error);
        break;
    }

    // In production, you might want to send logs to a service
    if (process.env.NODE_ENV === 'production') {
      // TODO: Integrate with logging service (e.g., Sentry, LogRocket, etc.)
    }
  }

  debug(message: string, context?: Record<string, any>) {
    this.log(this.createLogEntry('debug', message, context));
  }

  info(message: string, context?: Record<string, any>) {
    this.log(this.createLogEntry('info', message, context));
  }

  warn(message: string, context?: Record<string, any>) {
    this.log(this.createLogEntry('warn', message, context));
  }

  error(message: string, error?: Error, context?: Record<string, any>) {
    this.log(this.createLogEntry('error', message, context, error));
  }

  // Log API requests
  apiRequest(method: string, url: string, context?: Record<string, any>) {
    this.info(`API ${method} Request: ${url}`, context);
  }

  // Log API responses
  apiResponse(method: string, url: string, status: number, context?: Record<string, any>) {
    const level = status >= 400 ? 'warn' : 'info';
    this[level](`API ${method} Response: ${url} (${status})`, context);
  }

  // Log user actions
  userAction(action: string, context?: Record<string, any>) {
    this.info(`User Action: ${action}`, context);
  }
}

// Singleton instance
export const logger = new Logger();

// Convenience function for logging errors
export function logError(message: string, error: unknown, context?: Record<string, any>) {
  const err = error instanceof Error ? error : new Error(String(error));
  logger.error(message, err, context);
}