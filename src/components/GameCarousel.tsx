import { useEffect, useRef, useState } from 'react';
import { Box, IconButton, Skeleton, Typography } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import PosterCard, { POSTER_WIDTH } from './PosterCard';
import type { Game } from '../types/Game';

interface Props {
  title: string;
  games: Game[];
  loading?: boolean;
  onAdd: (game: Game) => void;
  /** Show each game's position in the row. */
  showRank?: boolean;
  /** Move the row along by itself every few seconds. */
  autoPlay?: boolean;
}

const GAP = 16; // px between cards
const SCROLL_STEP = (POSTER_WIDTH + GAP) * 3; // move 3 cards at a time

/** A row of poster cards that scrolls sideways, with arrow buttons. */
const GameCarousel = ({
  title,
  games,
  loading = false,
  onAdd,
  showRank = false,
  autoPlay = false,
}: Props) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  // Turn each arrow off when there is nothing more to see on that side.
  const updateArrows = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, [games, loading]);

  const scroll = (distance: number) =>
    scrollerRef.current?.scrollBy({ left: distance, behavior: 'smooth' });

  // Auto-play: move along, then go back to the start at the end.
  useEffect(() => {
    const prefersLessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!autoPlay || prefersLessMotion) return;

    const timer = setInterval(() => {
      const el = scrollerRef.current;
      // Pause while someone is pointing at or tabbing through the row.
      if (!el || el.matches(':hover, :focus-within')) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      if (atEnd) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: SCROLL_STEP, behavior: 'smooth' });
    }, 4000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  return (
    <Box component="section" sx={{ mb: 5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
        <Typography variant="h6" component="h2" sx={{ flexGrow: 1 }}>{title}</Typography>
        <IconButton
          onClick={() => scroll(-SCROLL_STEP)}
          disabled={!canLeft}
          aria-label={`Scroll ${title} left`}
        >
          <ChevronLeftIcon />
        </IconButton>
        <IconButton
          onClick={() => scroll(SCROLL_STEP)}
          disabled={!canRight}
          aria-label={`Scroll ${title} right`}
        >
          <ChevronRightIcon />
        </IconButton>
      </Box>

      {!loading && games.length === 0 && (
        <Typography color="text.secondary">No games to show right now.</Typography>
      )}

      <Box
        ref={scrollerRef}
        onScroll={updateArrows}
        sx={{
          display: 'flex',
          gap: `${GAP}px`,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
        }}
      >
        {loading
          ? [1, 2, 3, 4, 5, 6, 7].map((n) => (
              <Skeleton
                key={n}
                variant="rounded"
                width={POSTER_WIDTH}
                height={POSTER_WIDTH * (4 / 3) + 60} // cover plus name and year
                sx={{ flexShrink: 0 }}
              />
            ))
          : games.map((game, i) => (
              <PosterCard
                key={game.id}
                game={game}
                rank={showRank ? i + 1 : undefined}
                onAdd={onAdd}
              />
            ))}
      </Box>
    </Box>
  );
};

export default GameCarousel;
