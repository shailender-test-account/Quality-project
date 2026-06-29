
import { app } from "./app.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";


dotenv.config(
    {
        path:"./.env"
    }
)

const port=process.env.PORT;







// const _config = {
//     PORT: process.env.PORT || 8080,
//     MONGODB_URI: process.env.MONGODB_URI,
//     NODE_ENV: process.env.NODE_ENV || "development",
//     CORS_ORIGIN: process.env.CORS_ORIGIN || "*",
//     ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
//     ACCESS_TOKEN_EXPIRY: process.env.ACCESS_TOKEN_EXPIRY || "1d",
//     REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
//     REFRESH_TOKEN_EXPIRY: process.env.REFRESH_TOKEN_EXPIRY || "10d",
// };

// Object.entries(_config).forEach(([key, value]) => {
//     if (value === undefined) {
//         throw new Error(`CRITICAL ERROR: Environment variable ${key} is missing!`);
//     }
// });

// export const config = Object.freeze(_config);

connectDB()
    .then(() => {
        // 2. Start Express Server only after DB is ready
        app.on("error", (error) => {
            console.error("Express App Error: ", error);
            throw error;
        });

        app.listen(port, () => {
            console.log(`⚙️  Server is running at port: ${port}`);
            console.log(`🌐 Environment: ${process.env.NODE_ENV}`);
        });
    })
    .catch((err) => {
        console.log("MongoDB connection failed!!! ", err);
    });

