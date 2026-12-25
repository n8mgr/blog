import { defineConfig } from '@playwright/test';

const url = 'http://127.0.0.1:8787';

export default defineConfig({
  use: { baseURL: url },
  webServer: {
    command: 'npx wrangler dev --ip 127.0.0.1 --port 8787',
    url,
  },
});
