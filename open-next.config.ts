import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Every page is rendered on request (no ISR), so no incremental cache is configured.
const config = defineCloudflareConfig();

export default {
  ...config,
  // `npm run build` runs OpenNext, so OpenNext must call Next directly rather than the build script.
  buildCommand: "npx next build",
};
