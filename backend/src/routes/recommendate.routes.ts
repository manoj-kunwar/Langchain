import {Router} from "express"
import { recommendedMovies } from "../controllers/recommendate.controller.js";

export const recommendRouter = Router();

recommendRouter.post("/", recommendedMovies);
