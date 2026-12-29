import { useState, useEffect } from 'react';
import {
  Box,
  Chip,
  Skeleton,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import EmptyState from './EmptyState';
import GameListItem from './GameListItem';
import Pager from './Pager';
import SearchBar from './SearchBar';
import { searchGames } from '../api/searchGames';
import { useAddGame } from '../hooks/useAddGame';
import type { Game } from '../types/Game';

const PAGE_SIZE = 10;
const MIN_LETTERS = 3;

type SearchMode = 'category' | 'name';

/** Hint text and one-click example searches for each mode. */
const MODES = {
  category: {
    placeholder: 'Category, e.g. horror',
    examples: ['Horror', 'Racing', 'Puzzle', 'Strategy', 'Fantasy'],
  },
  name: {
    placeholder: 'Game name, e.g. Zelda',
    examples: ['Marvel Rivals', 'Zelda', 'Minecraft', 'Hollow Knight'],
  },
};

/**
 * Strips filler words ("game"/"games") from the query.
 * All genre/theme/keyword resolution is handled entirely on the backend.
 */
function cleanCategory(query: string): string {
  return query.replace(/\bgames?\b/gi, '').trim();
}

const GameSearch = () => {
  const addGame = useAddGame();

  const [mode, setMode] = useState<SearchMode>('category');
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [page, setPage] = useState(1);

  const [results, setResults] = useState<Game[]>([]);
  const [total, setTotal] = useState(0);
  // idle = nothing searched yet
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  // Wait until the user stops typing before searching.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query.trim()), 500);
    return () => clearTimeout(timer);
  }, [query]);

  // Run the search.
  useEffect(() => {
    const term = mode === 'category' ? cleanCategory(debouncedQuery) : debouncedQuery;

    if (debouncedQuery.length < MIN_LETTERS || !term) {
      setStatus('idle');
      return;
    }

    // Ignore the response if the user has already started another search.
    let cancelled = false;
    setStatus('loading');

    const request =
      mode === 'category'
        ? searchGames('', page, PAGE_SIZE, term)
        : searchGames(term, page, PAGE_SIZE);

    request
      .then((data) => {
        if (cancelled) return;
        setResults(data.games);
        setTotal(data.total);
        setStatus('done');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, mode, page]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handleModeChange = (_: unknown, newMode: SearchMode | null) => {
    if (!newMode) return; // the active button was clicked again
    setMode(newMode);
    setQuery('');
    setDebouncedQuery('');
    setPage(1);
  };

  const handlePageChange = (_: unknown, newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0 });
  };

  return (
    <Box sx={{ maxWidth: 840, mx: 'auto' }}>
      <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
        Find your next game
      </Typography>

      {/* Search controls */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 1.5,
          mb: 3,
        }}
      >
        <ToggleButtonGroup
          exclusive
          value={mode}
          onChange={handleModeChange}
          aria-label="Search by"
        >
          <ToggleButton value="category" sx={modeButtonSx}>Category</ToggleButton>
          <ToggleButton value="name" sx={modeButtonSx}>Name</ToggleButton>
        </ToggleButtonGroup>

        <SearchBar
          value={query}
          onChange={handleQueryChange}
          placeholder={MODES[mode].placeholder}
        />
      </Box>

      {/* Before searching: example searches */}
      {status === 'idle' && (
        <EmptyState
          title="Not sure where to start?"
          message={`Try one of these, or type at least ${MIN_LETTERS} letters.`}
        >
          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1 }}>
            {MODES[mode].examples.map((example) => (
              <Chip
                key={example}
                label={example}
                variant="outlined"
                onClick={() => handleQueryChange(example)}
              />
            ))}
          </Box>
        </EmptyState>
      )}

      {status === 'loading' &&
        [1, 2, 3].map((n) => (
          <Skeleton key={n} variant="rounded" height={180} sx={{ mb: 2 }} />
        ))}

      {status === 'error' && (
        <EmptyState
          title="Search isn't working right now"
          message="Check your connection and try again in a moment."
        />
      )}

      {status === 'done' && results.length === 0 && (
        <EmptyState
          title={`No games found for "${debouncedQuery}"`}
          message="Check the spelling, or switch between category and name."
        />
      )}

      {status === 'done' && results.length > 0 && (
        <>
          {results.map((game) => (
            <GameListItem key={game.id} game={game} onAdd={addGame} />
          ))}
          <Pager
            page={page}
            pageCount={Math.ceil(total / PAGE_SIZE)}
            onChange={handlePageChange}
          />
        </>
      )}
    </Box>
  );
};

/** Same width for both buttons: half the row on phones, 120px on larger screens. */
const modeButtonSx = { width: { xs: '50%', sm: 120 } };

export default GameSearch;
