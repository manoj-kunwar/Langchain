import type { RecommendationResponse } from "@/types/movie";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function getMovieRecommendations(data: {
  userPrompt: string;
  genre: string;
  mood: string;
  count: number;
}): Promise<RecommendationResponse> {

  const response = await fetch(
    `${API_URL}/api/recommed`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to get movie recommendations");
  }

  return response.json();
}