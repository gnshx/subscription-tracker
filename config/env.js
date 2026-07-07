import { config } from 'dotenv';

config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV;
const MONGO_DB_URI = process.env.MONGO_DB_URI;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN;
const TOKEN = process.env.TOKEN;
export {
     PORT,
     NODE_ENV,
     MONGO_DB_URI,
     JWT_SECRET,
     JWT_EXPIRES_IN, TOKEN
};
