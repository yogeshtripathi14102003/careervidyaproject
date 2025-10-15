

// import express from "express";
// import cors from "cors";
// import helmet from "helmet";
// import morgan from "morgan";
// import connectDB from "./config/db.js";

// import authRouter from "./router/AuthRouter.js";// register api 
// import cookieParser from "cookie-parser";
// import passport from "./config/passport.js";


// import { seedDefaultAdmin } from "./seedAdmin.js";
// import path from "path";
// import { dirname } from "path";
// import { fileURLToPath } from "url";



// import sessionMiddleware from "./config/session.js";

// // import ApiError from "./utilities/ApiError.js";


// const app = express();

// // ✅ Middlewares
// app.use(express.json());
// app.use(
//   cors({
//     origin: [
//       "http://localhost:3000", // local frontend
//       "http://192.168.1.36:3000", // LAN frontend
//       "https://yourdomain.com", // production frontend
//     ],
//     credentials: true, // allow cookies/headers

//     origin: "http://localhost:3000", // frontend origin
//     credentials: true, // allow credentials (cookies, auth headers)
//   })
// );

// app.use(helmet());
// app.use(morgan("dev"));
// app.use(cookieParser());

// // ✅ Session (needed for passport session strategy)
// app.use(sessionMiddleware);

// app.use(passport.initialize());
// app.use(passport.session());

// // ✅ Start Server (connect DB + seed admin)
// const startServer = async () => {
//   try {
//     await connectDB();
//     console.log("✅ DB Connected");

//     await seedDefaultAdmin();
//     console.log("✅ Seeding completed");
//   } catch (err) {
//     console.error("❌ Startup failed:", err);
//     process.exit(1);
//   }
// };
// startServer();

// // ✅ ES Modules dirname fix
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// if (process.env.NODE_ENV !== "production") {
//   // app.use("/dev", devTestRouter);
// }

// app.use("/api/register", authRouter);

// app.use((req, res, next) => {
//   next(new ApiError(404, "Route not found"));
// });

// // app.use(errorHandler);

// export default app;


import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import connectDB from "./config/db.js";
import authRouter from "./router/AuthRouter.js";
import cookieParser from "cookie-parser";
import passport from "./config/passport.js";
import { seedDefaultAdmin } from "./seedAdmin.js";
import sessionMiddleware from "./config/session.js";

const app = express();

// ✅ Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // optional if using form data
app.use(cookieParser());
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://192.168.1.36:3000",
      "https://yourdomain.com",
    ],
    credentials: true,
  })
);
app.use(helmet());
app.use(morgan("dev"));

// ✅ Session & Passport
app.use(sessionMiddleware);
app.use(passport.initialize());
app.use(passport.session());

// ✅ Routes
app.use("/api/v1", authRouter);

// ✅ Error for unknown routes
app.use((req, res, next) => {
  res.status(404).json({ msg: "Route not found" });
});

// ✅ Start Server
const startServer = async () => {
  try {
    await connectDB();
    console.log("✅ DB Connected");
    await seedDefaultAdmin();
    console.log("✅ Seeding completed");
  } catch (err) {
    console.error("❌ Startup failed:", err);
    process.exit(1);
  }
};
startServer();

export default app;

