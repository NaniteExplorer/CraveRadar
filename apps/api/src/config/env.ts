import "dotenv/config";

/**
 * Typed, validated access to environment configuration. Fails fast at startup if
 * a required variable is missing, rather than blowing up deep in a request.
 */
class Environment {
  readonly port: number;
  readonly nodeEnv: string;
  readonly mongoUri: string;

  constructor(source: NodeJS.ProcessEnv) {
    this.nodeEnv = source.NODE_ENV ?? "development";
    this.port = Number(source.PORT ?? 4000);
    this.mongoUri = this.require(source, "MONGODB_URI");
  }

  private require(source: NodeJS.ProcessEnv, key: string): string {
    const value = source[key];
    if (!value) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
    return value;
  }

  get isProduction(): boolean {
    return this.nodeEnv === "production";
  }
}

export const env = new Environment(process.env);
