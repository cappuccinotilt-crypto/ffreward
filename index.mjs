import express from "express";
import app from "./dist/index.js";

// Keep a recognizable Express entrypoint for Vercel's framework detection.
if (typeof express !== "function" || typeof app !== "function") {
  throw new TypeError("Vercel Express entrypoint is not an Express application");
}

export default app;
