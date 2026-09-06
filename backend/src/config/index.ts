import dotenv from 'dotenv';
import path from 'path';

// FIX: Declare __dirname to resolve "Cannot find name '__dirname'" error in some TypeScript environments.
declare const __dirname: string;

dotenv.config({ path: path.join(__dirname, '../../.env') });

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/alumniconnect',
  jwt: {
    secret: process.env.JWT_SECRET || 'alumniconnect_dev_jwt_secret_key_change_in_production',
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  },
  logLevel: process.env.LOG_LEVEL || 'info',
};

export default config;
