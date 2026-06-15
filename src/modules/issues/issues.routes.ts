import { Router } from "express";
import { issueController } from "./issues.controller";
import auth from "../../middleware/auth.middleware";

const router = Router();

router.get("/", issueController.getAllIssues);
router.get("/:id", issueController.getSingleIssue);
router.post("/", auth("contributor", "maintainer"), issueController.createIssue);
router.patch("/:id", auth("contributor", "maintainer"), issueController.updateIssue);
router.delete("/:id", auth("maintainer"), issueController.deleteIssue);

export const issueRoutes = router;
