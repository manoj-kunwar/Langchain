"use client";

import { useState } from "react";
import { Sparkles, Loader2, WandSparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { getMovieRecommendations } from "@/lib/api";
import type { Movie } from "@/types/movie";

interface MovieFormProps {
  onResults: (movies: Movie[]) => void;
}

export function MovieForm({ onResults }: MovieFormProps) {

  const [userPrompt, setUserPrompt] = useState(
    "Suggest movies for a rainy night"
  );

  const [genre, setGenre] = useState("Romantic");
  const [mood, setMood] = useState("Relaxed");
  const [count, setCount] = useState("4");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await getMovieRecommendations({
        userPrompt,
        genre,
        mood,
        count: Number(count),
      });

      if (!response.success) {
        throw new Error("Could not generate recommendations");
      }

      onResults(response.recommendations.movies);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111116] p-6 shadow-2xl md:p-8">

      <div className="mb-7 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600/15">
          <WandSparkles className="h-6 w-6 text-violet-400" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white">
            Create your movie experience
          </h2>
          <p className="text-sm text-zinc-400">
            Tell AI what you feel like watching.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-200">
            What do you want to watch?
          </label>

          <Textarea
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            placeholder="Example: I want emotional romantic movies with a beautiful story..."
            className="min-h-28 resize-none border-white/10 bg-[#09090b] text-white placeholder:text-zinc-600 focus-visible:ring-violet-500"
            required
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-200">
              Movie Genre
            </label>

            <Select value={genre} onValueChange={setGenre}>
              <SelectTrigger className="h-11 border-white/10 bg-[#09090b] text-white">
                <SelectValue placeholder="Choose genre" />
              </SelectTrigger>

              <SelectContent>
                {[
                  "Romantic",
                  "Action",
                  "Comedy",
                  "Drama",
                  "Thriller",
                  "Horror",
                  "Sci-Fi",
                  "Adventure",
                  "Fantasy",
                  "Mystery",
                  "Animation",
                ].map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-200">
              Your Mood
            </label>

            <Select value={mood} onValueChange={setMood}>
              <SelectTrigger className="h-11 border-white/10 bg-[#09090b] text-white">
                <SelectValue placeholder="Choose mood" />
              </SelectTrigger>

              <SelectContent>
                {[
                  "Relaxed",
                  "Happy",
                  "Sad",
                  "Excited",
                  "Romantic",
                  "Motivated",
                  "Adventurous",
                  "Thoughtful",
                  "Scared",
                ].map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-200">
            Number of recommendations
          </label>

          <Select value={count} onValueChange={setCount}>
            <SelectTrigger className="h-11 border-white/10 bg-[#09090b] text-white">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              {[2, 3, 4, 5, 6, 8, 10].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n} Movies
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {error && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <Button
          type="submit"
          disabled={loading || !userPrompt.trim()}
          className="h-12 w-full bg-violet-600 text-base font-semibold text-white hover:bg-violet-500"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Finding your movies...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-5 w-5" />
              Generate Recommendations
            </>
          )}
        </Button>

      </form>
    </div>
  );
}