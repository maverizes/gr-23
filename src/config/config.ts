export const config = () => ({
    port: Number(process.env.PORT),
    jwt: {
        secret: process.env.JWT_SECRET,
    },
    database: {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        name: process.env.DB_NAME,
    },
})
