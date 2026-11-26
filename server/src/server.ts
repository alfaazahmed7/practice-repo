import 'dotenv/config';

import app from "./app.js";
import { connectToMongodb } from "./config/db.mongodb.js";
import pool from "./config/db.postgresql.js";

const PORT = process.env.PORT || 8000;
connectToMongodb();

const result = await pool.query("SELECT NOW()");
console.log("PostgreSQL connected:", result.rows[0].now);

app.listen(PORT, () => {
    console.log('Server is running properly!');
});

export default app;