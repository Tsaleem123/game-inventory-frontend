import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Skeleton,
  Typography,
} from '@mui/material';
import { useNavigate } from '@tanstack/react-router';
import EmptyState from './EmptyState';
import Layout from './Layout';
import Pager from './Pager';
import UserGameItem from './UserGameItem';
import {
  fetchUserGameList,
  removeFromUserList,
  updateGameRating,
  updateGameStatus,
} from '../api/userGames';
import { getToken } from '../auth/session';
import { useNotify } from '../notifications/useNotify';
import type { UserGameEntry } from '../types/UserGameEntry';
import { STATUS_OPTIONS, matchStatus } from '../utils/status';

/** How many games are shown per page. */
const PAGE_SIZE = 10;
const ALL = 'All';

/** "My games": the user's saved games with status filters. */
const UserGameList = () => {
  const [games, setGames] = useState<UserGameEntry[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(ALL);
  const [page, setPage] = useState(1);
  // The game waiting for a "yes, remove it" answer.
  const [toRemove, setToRemove] = useState<{ gameId: number; name: string } | null>(null);

  const token = getToken();
  const navigate = useNavigate();
  const notify = useNotify();

  useEffect(() => {
    if (!token) {
      // No valid session (missing or expired): go to the login page.
      navigate({ to: '/' });
      return;
    }
    fetchUserGameList(token)
      .then(setGames)
      .catch(() => setError('Could not load game list.'))
      .finally(() => setLoading(false));
  }, [token, navigate]);

  // ----- Changes to a game -----

  /** Updates one game on screen after the API has saved the change. */
  const updateEntry = (gameId: number, changes: Partial<UserGameEntry>) =>
    setGames((prev) => prev.map((g) => (g.gameId === gameId ? { ...g, ...changes } : g)));

  const handleRatingChange = async (gameId: number, rating: number) => {
    if (!token) return;
    try {
      await updateGameRating(token, gameId, rating);
      updateEntry(gameId, { rating });
    } catch {
      notify('Failed to update rating.', 'error');
    }
  };

  const handleStatusChange = async (gameId: number, status: string) => {
    if (!token) return;
    try {
      await updateGameStatus(token, gameId, status);
      updateEntry(gameId, { status });
    } catch {
      notify('Failed to update status.', 'error');
    }
  };

  const handleConfirmRemove = async () => {
    if (!token || !toRemove) return;
    const { gameId, name } = toRemove;
    setToRemove(null);
    try {
      await removeFromUserList(token, gameId);
      setGames((prev) => prev.filter((g) => g.gameId !== gameId));
      notify(`${name} removed from your list.`, 'success');
    } catch {
      notify(`Failed to remove ${name}.`, 'error');
    }
  };

  // ----- Filter and pagination -----

  const countFor = (option: string) =>
    option === ALL
      ? games.length
      : games.filter((g) => matchStatus(g.status) === option).length;

  const filteredGames =
    filter === ALL ? games : games.filter((g) => matchStatus(g.status) === filter);

  // Only the current page is rendered, so only those games load their details.
  const pageCount = Math.max(1, Math.ceil(filteredGames.length / PAGE_SIZE));
  // If the last page becomes empty, fall back to the new last page.
  const currentPage = Math.min(page, pageCount);
  const pageGames = filteredGames.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleFilterChange = (option: string) => {
    setFilter(option);
    setPage(1);
  };

  const handlePageChange = (_: unknown, newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0 });
  };

  return (
    <Layout>
      <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
        My games
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      {loading &&
        [1, 2, 3, 4].map((n) => (
          <Skeleton key={n} variant="rounded" height={118} sx={{ mb: 1.5 }} />
        ))}

      {!loading && !error && games.length === 0 && (
        <EmptyState
          title="Your list is empty"
          message="Find a game you like and add it to start tracking."
        >
          <Button variant="contained" onClick={() => navigate({ to: '/explore' })}>
            Explore games
          </Button>
        </EmptyState>
      )}

      {games.length > 0 && (
        <>
          {/* Status filters */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
            {[ALL, ...STATUS_OPTIONS].map((option) => (
              <Chip
                key={option}
                label={`${option} (${countFor(option)})`}
                color={filter === option ? 'primary' : 'default'}
                variant={filter === option ? 'filled' : 'outlined'}
                aria-pressed={filter === option}
                onClick={() => handleFilterChange(option)}
              />
            ))}
          </Box>

          {filteredGames.length === 0 && (
            <EmptyState
              title={`Nothing in "${filter}"`}
              message="Games you give this status will show up here."
            />
          )}

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {pageGames.map((entry) => (
              <UserGameItem
                key={entry.gameId}
                entry={entry}
                onRemove={(gameId, name) => setToRemove({ gameId, name })}
                onRatingChange={handleRatingChange}
                onStatusChange={handleStatusChange}
              />
            ))}
          </Box>

          <Pager page={currentPage} pageCount={pageCount} onChange={handlePageChange} />
        </>
      )}

      {/* Closes instantly so the game's name doesn't vanish mid-fade */}
      <Dialog
        open={toRemove !== null}
        onClose={() => setToRemove(null)}
        transitionDuration={{ exit: 0 }}
      >
        <DialogTitle>Remove this game?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {toRemove?.name} will leave your list, along with its status and rating.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setToRemove(null)}>Cancel</Button>
          <Button color="error" onClick={handleConfirmRemove}>Remove</Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default UserGameList;
