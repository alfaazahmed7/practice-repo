import { Pool } from "pg";

const pool = new Pool({
    connectionString: process.env.POSTGRES_URI,
});

pool.on('connect', () => {
    console.log('PostgreSQL client connected!');
});

pool.on('error', (error) => {
    console.error('PostgreSQL error:', error);
});

export default pool;