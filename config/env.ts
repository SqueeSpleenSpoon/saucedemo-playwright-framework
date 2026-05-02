function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export const ENV = {
  baseUrl: requireEnv('BASE_URL'),
  standardLogin: requireEnv('STANDARD_USER_LOGIN'),
  lockedLogin: requireEnv('LOCKED_USER_LOGIN'),
  problemLogn: requireEnv('PROBLEM_USER_LOGIN'),
  performanceGlitchLogn: requireEnv('PERFORMANCE_GLITCH_USER_LOGIN'),
  errorLogn: requireEnv('ERROR_USER_LOGIN'),
  visualLogn: requireEnv('VISUAL_USER_LOGIN'),
  password: requireEnv('USER_PASSWORD'),
};
