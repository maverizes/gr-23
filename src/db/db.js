import pg from "pg";

const pool = new pg.Pool({
    host: "localhost",
    port: 5432,
    user: "macbook",
    password: "qewrty123",
    database: "shop",
});

export default pool;
