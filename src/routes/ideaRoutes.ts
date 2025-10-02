import { Router } from "express";
import {
  createIdeaController,
  getAllIdeasController,
  updateIdeaVotesController,
} from "../controller/ideaController";

const ideaRouter = Router();

ideaRouter.post("/create-idea", createIdeaController);
ideaRouter.get("/get-all-ideas", getAllIdeasController);
ideaRouter.put("/update-votes/:ideaId", updateIdeaVotesController);

export default ideaRouter;
