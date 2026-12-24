export function validateEnv(
  config: Record<string, any>,
): Record<string, any> {
  for (const key of ['APP_NAME', 'APP_VERSION', 'API_KEY']) {
    if (typeof config[key] !== 'string' || !config[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }
  return config;
}
