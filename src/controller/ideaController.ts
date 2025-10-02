import { Request, Response, NextFunction } from "express";
import { createIdea, getAllIdeas, updateIdeaVotes } from "../models/ideaModel";

// controller to create a new idea
export const createIdeaController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { idea } = req.body;
  try {
    const result = await createIdea(idea);
    res.status(201).json({
      success: true,
      message: "Idea created successfully",
      data: result,
    });
  } catch (err: any) {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
      success: false,
      message: err.message || "Failed to create idea.",
    });
  }
};

// controller to get all ideas
export const getAllIdeasController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const ideas = await getAllIdeas();
    res.status(200).json({
      success: true,
      data: ideas,
    });
  } catch (err: any) {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
      success: false,
      message: err.message || "Failed to fetch ideas.",
    });
  }
};

// controller to update the votes of an idea
export const updateIdeaVotesController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const ideaId = req.params.ideaId;
  try {
    const result = await updateIdeaVotes(Number(ideaId));
    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (err: any) {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
      success: false,
      message: err.message || "Failed to update idea votes.",
    });
  }
};
