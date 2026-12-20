import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./cloudflare/trystero-relay/wrangler.jsonc" },
    }),
  ],
  test: {
    include: ["cloudflare/trystero-relay/*.test.mjs"],
  },
});
