import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { authRoute } from "./modules/auth/auth.routes";

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoute);

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Express server",
    author: "Assignment-2",
  });
});

export default app;