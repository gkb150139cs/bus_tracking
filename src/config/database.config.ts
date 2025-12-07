import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  uri: process.env.MONGO_URI ?? 'mongodb://localhost:27017/bus-tracking',
  name: process.env.MONGO_DB_NAME ?? 'bus-tracking',
}));
