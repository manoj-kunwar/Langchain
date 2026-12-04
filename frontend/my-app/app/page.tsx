"use client";

import { useState } from "react";
import { ArrowDown, Sparkles } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { MovieForm } from "@/components/movie-form";
import { MovieResults } from "@/components/movie-results";

import type { Movie } from "@/types/movie";

export default function Home() {

  const [movies, setMovies] = useState<Movie[]>([]);

  function handleResults(results: Movie[]) {
    setMovies(results);

    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  return (
    <main className="min-h-screen bg-[#09090b]">

      <Navbar />

      {/* Hero Section */}

      <section className="relative overflow-hidden px-6 pb-16 pt-20 md:pb-24 md:pt-28">

        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            <Sparkles className="h-4 w-4" />
            Your personal AI movie companion
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
            Find movies that
            <br />
            match your
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              {" "}mood.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-zinc-400 md:text-lg">
            Not sure what to watch tonight? Tell us how you feel.
            Our AI understands your mood and discovers movies
            that are perfect for you.
          </p>

          <a
            href="#recommend"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-violet-600 px-7 py-3.5 font-semibold text-white transition hover:bg-violet-500"
          >
            Discover Movies
            <ArrowDown className="h-4 w-4" />
          </a>

        </div>
      </section>

      {/* Recommendation Section */}

      <section
        id="recommend"
        className="mx-auto grid max-w-7xl scroll-mt-24 gap-10 px-6 pb-24 lg:grid-cols-[0.9fr_1.1fr]"
      >

        <div className="lg:sticky lg:top-24 lg:self-start">
          <MovieForm onResults={handleResults} />
        </div>

        <div className="min-w-0">
          <MovieResults movies={movies} />
        </div>

      </section>

      {/* Footer */}

      <footer
        id="about"
        className="border-t border-white/10 px-6 py-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-sm text-zinc-500 sm:flex-row">

          <p>
            © 2026 CineMatch AI. Made for movie lovers.
          </p>

          <p className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-400" />
            Powered by Gemini AI
          </p>

        </div>
      </footer>

    </main>
  );
}