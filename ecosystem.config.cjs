// PM2 process file for the public site.  Start with:  pm2 start ecosystem.config.cjs
module.exports = {
  apps: [
    {
      name: 'kuberanow-blog',
      cwd: __dirname,
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3001 -H 127.0.0.1', // only reachable through Nginx, not directly from the internet
      env: {
        NODE_ENV: 'production',
        NODE_OPTIONS: '--max-old-space-size=384',
      },
      max_memory_restart: '450M',
      time: true,
    },
  ],
}
