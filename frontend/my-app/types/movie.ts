export interface Movie {
  title: string;
  year: number;
  genre: string[];
  cast: string[];
  reason: string;
  rating: number;
}

export interface Recommendation {
  movies: Movie[];
}

export interface RecommendationResponse {
  success: boolean;
  recommendations: Recommendation;
}