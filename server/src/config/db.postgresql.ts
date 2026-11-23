import { Pool } from "pg";

const pool = new Pool({
    connectionString: process.env.POSTGRES_URI,
});

pool.on('error', (error) => {
    console.error('Unexpected PostgreSQL error:', error);
});

export default pool;