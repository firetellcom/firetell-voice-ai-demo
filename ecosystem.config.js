module.exports = {
  apps: [
    {
      name: 'voice-ai-server-prod',
      script: './apps/server-api/dist/index.js',
      instances: 'max',
      exec_mode: 'cluster',
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      merge_logs: true,
      env_file: '.env'
    },
  ],

};
