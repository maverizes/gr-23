import { config } from "dotenv";

config();

const appConfig = {
    port: parseInt(process.env.PORT) || 3000,
    host: process.env.HOST,
};

export default appConfig;
