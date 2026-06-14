import mongoose from "mongoose";
import { env } from "./env.js";

/**
 * Thin wrapper around the Mongoose connection lifecycle. Single responsibility:
 * connect/disconnect. No credentials live here — they come from `env`.
 */
export class Database {
  private connected = false;

  async connect(): Promise<void> {
    if (this.connected) return;
    await mongoose.connect(env.mongoUri);
    this.connected = true;
    console.log("[db] MongoDB connection established");
  }

  async disconnect(): Promise<void> {
    if (!this.connected) return;
    await mongoose.disconnect();
    this.connected = false;
    console.log("[db] MongoDB connection closed");
  }
}

export const database = new Database();
