import 'dotenv/config';
import { Pool } from 'pg';

console.log('Password exists:', !!process.env.DB_PASSWORD);
const pool = new Pool({
    user: 'postgres',
    password: process.env.DB_PASSWORD,
    host: 'localhost',
    port: 5432,
    database: 'music-platform_BD'
});

export default pool;
