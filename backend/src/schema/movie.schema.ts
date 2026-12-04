import {z} from 'zod'
// zod = ts first schema validation liberary
// langchain = zod to define the EXACT shape of the AI output

export const MoviesSchema = z.object({
  title : z.string().describe("Movies Title"),
//   ts = langchain seeds this descriptions to the model
// model will know each field should conatain what

 year : z.number().describe("Release year"),
 genre : z.array(z.string()).describe("List of genre"),
 cast : z.array(z.string()).describe("Top 5 cast members"),
 reason : z.string().describe("why this matches the user's mood and perferance"),
 rating : z.number().min(1).max(10).describe("IMDB style rating out of 10")


})

export const RecommendationSchema = z.object({
  movies : z.array(MoviesSchema).describe("List of Recommended movies")
})

export type Movie = z.infer<typeof MoviesSchema>;
export type Recommendation = z.infer<typeof RecommendationSchema>;
