import { Sparkles, Film } from "lucide-react";

import { MovieCard } from "./movie-card";
import type { Movie } from "@/types/movie";

interface MovieResultsProps {
  movies: Movie[];
}

export function MovieResults({ movies }: MovieResultsProps) {

  if (movies.length === 0) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-8 text-center">

        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">
          <Film className="h-7 w-7 text-violet-400" />
        </div>

        <h3 className="text-lg font-semibold text-white">
          Your next favorite movie awaits
        </h3>

        <p className="mt-2 max-w-sm text-sm text-zinc-500">
          Describe your mood and let AI discover movies you'll love.
        </p>

      </div>
    );
  }

  return (
    <section id="results" className="scroll-mt-24 space-y-6">

      <div className="flex flex-wrap items-end justify-between gap-3">

        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-violet-400">
            <Sparkles className="h-4 w-4" />
            AI GENERATED RESULTS
          </div>

          <h2 className="text-2xl font-bold text-white md:text-3xl">
            Your movie recommendations
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Movies selected based on your preferences.
          </p>
        </div>

        <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-400">
          {movies.length} Movies found
        </div>

      </div>

      <div className="grid gap-5 md:grid-cols-2">

        {movies.map((movie, index) => (
          <MovieCard
            key={`${movie.title}-${movie.year}`}
            movie={movie}
            index={index}
          />
        ))}

      </div>

    </section>
  );
}