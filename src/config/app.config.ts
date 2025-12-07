import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  name: process.env.APP_NAME ?? 'Bus Tracking API',
  version: process.env.APP_VERSION ?? '1.0.0',
  prefix: process.env.API_PREFIX ?? 'api',
}));
