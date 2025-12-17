import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    // No server-side variables needed for now
  },
  client: {
    // Nothing here just yet
  },
  runtimeEnv: {
    // No runtime environment variables to load for now
  },
})