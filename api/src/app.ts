import cors from "cors";
import express from "express";
import ErrorRoute from "./routes/error";
import MinioRouter from "./routes/minio";
import UsersRouter from "./routes/users";
import HealthRoute from "./routes/health";
import bearerAuth from "./lib/auth/bearerAuth";
// import BucketsRouter from "./routes/buckets.route";
import MinioAdminRouter from "./routes/minio/admin";
import CompaniesRouter from "./routes/companies.route";

const version = "v1";
const app = express();

app.use(cors());
app.use(express.json());
app.use("/", HealthRoute);

app.use(bearerAuth);
app.use(`/${version}/error`, ErrorRoute);
app.use(`/${version}/users`, UsersRouter);
app.use(`/${version}/minio`, MinioRouter);
// app.use(`/${version}/buckets`, BucketsRouter);
app.use(`/${version}/companies`, CompaniesRouter);

app.use(bearerAuth); // TODO: Change to admin auth only
app.use(`/${version}/minio-admin`, MinioAdminRouter);

export default app;
