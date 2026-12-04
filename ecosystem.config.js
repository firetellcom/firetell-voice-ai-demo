const path = require('path');

const serverDir = path.join(__dirname, 'apps/server-api');

module.exports = {
  apps: [
    {
      name: 'voice-ai-server-prod',
      // Run from apps/server-api so dotenv picks up apps/server-api/.env
      cwd: serverDir,
      script: 'dist/index.js',
      instances: 'max',
      exec_mode: 'cluster',
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      merge_logs: true,
      env_file: path.join(serverDir, '.env'),
    },
  ],
};
