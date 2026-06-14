/**
 * @crave-radar/types
 * -------------------
 * Single source of truth for the domain model shared across the Next.js web app,
 * the (future) React Native app, and the NestJS/Node API.
 *
 * Keep this package framework-agnostic: pure TypeScript types + small value
 * objects only. No React, no Mongoose, no Express imports.
 */

export * from "./geo.js";
export * from "./vendor.js";
export * from "./user.js";
export * from "./social.js";
