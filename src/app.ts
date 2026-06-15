import express, {
  type Application,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { authRoute } from "./modules/auth/auth.routes";
import { issueRoutes } from "./modules/issues/issues.routes";
import globalErrorHandler from "./middleware/globalErrorHandler";

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoute);
app.use("/api/issues", issueRoutes);


app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Express server",
    author: "Assignment-2",
  });
});

app.use(globalErrorHandler);

export default app;
