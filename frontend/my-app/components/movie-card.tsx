import { Star, Clapperboard, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

import type { Movie } from "@/types/movie";

interface MovieCardProps {
  movie: Movie;
  index: number;
}

export function MovieCard({ movie, index }: MovieCardProps) {

  return (
    <Card className="group overflow-hidden border-white/10 bg-[#111116] transition duration-300 hover:-translate-y-1 hover:border-violet-500/40">

      <CardContent className="p-5">

        <div className="mb-5 flex items-start justify-between">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/15 text-sm font-bold text-violet-400">
            {String(index + 1).padStart(2, "0")}
          </div>

          <div className="flex items-center gap-1 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-3 py-1.5 text-sm text-yellow-400">
            <Star className="h-4 w-4 fill-yellow-400" />
            {movie.rating}/10
          </div>

        </div>

        <h3 className="mb-1 text-xl font-bold text-white transition group-hover:text-violet-300">
          {movie.title}
        </h3>

        <p className="mb-4 text-sm text-zinc-500">
          {movie.year}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {movie.genre.map((g) => (
            <Badge
              key={g}
              variant="outline"
              className="border-violet-500/20 bg-violet-500/5 text-violet-300"
            >
              {g}
            </Badge>
          ))}
        </div>

        <div className="mb-5 rounded-xl bg-white/[0.03] p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-300">
            <Clapperboard className="h-4 w-4" />
            Why AI recommends this
          </div>

          <p className="text-sm leading-6 text-zinc-400">
            {movie.reason}
          </p>
        </div>

        <div className="space-y-2">

          <div className="flex items-center gap-2 text-sm text-zinc-300">
            <Users className="h-4 w-4 text-zinc-500" />
            Top Cast
          </div>

          <p className="text-sm leading-6 text-zinc-500">
            {movie.cast.join(" · ")}
          </p>

        </div>

      </CardContent>
    </Card>
  );
}