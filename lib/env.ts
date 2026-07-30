/**
 * Environment configuration validation
 * Ensures all required environment variables are present and valid
 */

// Environment variable schema
const envSchema = {
  NEXT_PUBLIC_API_URL: {
    required: true,
    description: 'Backend API base URL',
    validate: (value: string) => {
      try {
        new URL(value);
        return true;
      } catch {
        return false;
      }
    },
  },
  NODE_ENV: {
    required: true,
    description: 'Environment mode (development, production, test)',
    validate: (value: string) => ['development', 'production', 'test'].includes(value),
  },
  NEXT_PUBLIC_ENABLE_ANALYTICS: {
    required: false,
    description: 'Enable analytics tracking',
    defaultValue: 'false',
    validate: (value: string) => ['true', 'false'].includes(value),
  },
  NEXT_PUBLIC_ENABLE_ERROR_MONITORING: {
    required: false,
    description: 'Enable error monitoring service integration',
    defaultValue: 'false',
    validate: (value: string) => ['true', 'false'].includes(value),
  },
} as const;

export interface EnvConfig {
  NEXT_PUBLIC_API_URL: string;
  NODE_ENV: 'development' | 'production' | 'test';
  NEXT_PUBLIC_ENABLE_ANALYTICS: boolean;
  NEXT_PUBLIC_ENABLE_ERROR_MONITORING: boolean;
}

function parseBoolean(value: string | undefined): boolean {
  return value === 'true';
}

/**
 * Validate and return environment configuration
 * Throws error in development if required variables are missing
 * Returns defaults for optional variables in production
 */
export function getEnvConfig(): EnvConfig {
  const errors: string[] = [];
  const config: Partial<EnvConfig> = {};

  // Check each environment variable
  for (const [key, schema] of Object.entries(envSchema)) {
    const value = process.env[key];

    // Handle required variables
    if (schema.required && !value) {
      errors.push(`Missing required environment variable: ${key} - ${schema.description}`);
      continue;
    }

    // Use default for optional variables
    const actualValue = value || ('defaultValue' in schema ? schema.defaultValue : undefined);
    
    if (!actualValue) {
      continue; // Skip if no value and no default
    }

    // Validate the value
    if (schema.validate && !schema.validate(actualValue)) {
      errors.push(`Invalid value for ${key}: "${actualValue}" - ${schema.description}`);
      continue;
    }

    // Parse the value based on key patterns
    if (key.startsWith('NEXT_PUBLIC_') && (key.includes('ENABLE') || key.includes('FLAG'))) {
      config[key as keyof EnvConfig] = parseBoolean(actualValue) as any;
    } else {
      config[key as keyof EnvConfig] = actualValue as any;
    }
  }

  // In development, throw errors immediately
  if (errors.length > 0 && process.env.NODE_ENV === 'development') {
    throw new Error(
      `Environment configuration errors:\n${errors.map(e => `  - ${e}`).join('\n')}\n\n` +
      `Please check your .env file or .env.example for reference.`
    );
  }

  // In production, log warnings but continue
  if (errors.length > 0 && process.env.NODE_ENV === 'production') {
    console.warn('Environment configuration issues:', errors);
  }

  return {
    NEXT_PUBLIC_API_URL: config.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
    NODE_ENV: (config.NODE_ENV || 'development') as 'development' | 'production' | 'test',
    NEXT_PUBLIC_ENABLE_ANALYTICS: config.NEXT_PUBLIC_ENABLE_ANALYTICS || false,
    NEXT_PUBLIC_ENABLE_ERROR_MONITORING: config.NEXT_PUBLIC_ENABLE_ERROR_MONITORING || false,
  };
}

// Singleton instance
let envConfig: EnvConfig | null = null;

/**
 * Get cached environment configuration
 */
export function useEnvConfig(): EnvConfig {
  if (!envConfig) {
    envConfig = getEnvConfig();
  }
  return envConfig;
}

/**
 * Check if we're in development mode
 */
export function isDevelopment(): boolean {
  return process.env.NODE_ENV === 'development';
}

/**
 * Check if we're in production mode
 */
export function isProduction(): boolean {
  return process.env.NODE_ENV === 'production';
}

/**
 * Check if we're in test mode
 */
export function isTest(): boolean {
  return process.env.NODE_ENV === 'test';
}