// import {Request, Response} from 'express';
// import { getRecommendation } from '../services/langchain.service.js';


// export async function recommendedMovies(req:Request, res: Response) {
//  try {
//         const {
//           userPrompt = "Suggest movies for a rainy night ",
//           genre =" romantic",
//           mood =" relaxed",
//           count = 2
//         }  = req.body;
//         const result = await getRecommendation({
//           userPrompt, genre, mood, count : Number(count)
//         })
//         res.send (result);
//  } catch (error) {
//          console.log(error);
//          res.status(500).json({error : "Somthing goes wrong!"})
          
//  }  
// }



import type { Request, Response } from "express";
import { getRecommendation } from "../services/langchain.service.js";
import { getStructuredRecommendations } from "../services/langchain.service.js";

export async function recommendedMovies(req: Request, res: Response) {
    try {
        const {
            userPrompt = "Suggest movies for a rainy night",
            genre = "Romantic",
            mood = "Relaxed",
            count = 2
        } = req.body ;

        const result = await getStructuredRecommendations({
            userPrompt,
            genre,
            mood,
            count: Number(count)
        });

        res.status(200).json({
            success: true,
            recommendations: result
        });

    } catch (error) {
        console.error("Movie recommendation error:", error);

        res.status(500).json({
            success: false,
            error: "Something went wrong!"
        });
    }
}
