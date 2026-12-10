const path = require('node:path');

module.exports = {
  apps: [
    {
      name: 'the-park-townhouse',
      cwd: __dirname,
      script: 'server.js',
      exec_mode: 'fork',
      instances: 1,
      node_args: '--no-warnings --env-file-if-exists=.env',
      env: {
        NODE_ENV: 'production'
      },
      max_memory_restart: '300M',
      autorestart: true,
      restart_delay: 2000,
      kill_timeout: 5000,
      time: true,
      out_file: path.join(__dirname, 'logs', 'pm2-out.log'),
      error_file: path.join(__dirname, 'logs', 'pm2-error.log'),
      merge_logs: true
    }
  ]
};
