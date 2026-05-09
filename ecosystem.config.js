module.exports = {
  apps: [
    {
      name: 'college-backend',
      script: './server/src/index.js',
      cwd: './server',
      instances: 1,
      env: {
        NODE_ENV: 'development',
        PORT: 5000,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 5000,
      },
    },
    {
      name: 'college-frontend',
      script: 'npm',
      args: 'start',
      cwd: './client',
      instances: 1,
      env: {
        NODE_ENV: 'development',
        PORT: 3000,
      },
    },
  ],
};
