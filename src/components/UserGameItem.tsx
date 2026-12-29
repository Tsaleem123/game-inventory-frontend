import { useEffect, useState } from 'react';
import { Box, IconButton, Paper, Skeleton, Tooltip, Typography } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import GameCover from './GameCover';
import RatingDropdown from './RatingDropdown';
import StatusDropdown from './StatusDropdown';
import { searchGameById } from '../api/searchGameById';
import type { Game } from '../types/Game';
import type { UserGameEntry } from '../types/UserGameEntry';
import { getReleaseYear } from '../utils/game';

interface Props {
  entry: UserGameEntry;
  onRemove: (gameId: number, name: string) => void;
  onRatingChange: (gameId: number, rating: number) => void;
  onStatusChange: (gameId: number, status: string) => void;
}

/** One row of "My games". Loads its own cover and name from the API. */
const UserGameItem = ({ entry, onRemove, onRatingChange, onStatusChange }: Props) => {
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    searchGameById(entry.gameId)
      .then((data) => {
        if (!cancelled) setGame(data);
      })
      .catch(() => {
        if (!cancelled) setGame(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [entry.gameId]);

  if (loading) return <Skeleton variant="rounded" height={118} />;

  const name = game?.name ?? 'Unknown game';
  // Joins whichever details exist, e.g. "2015 · Adventure, Shooter"
  const details = [
    game && getReleaseYear(game),
    game?.genres?.map((genre) => genre.name).join(', '),
  ].filter(Boolean).join(' · ');

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 1.5,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { sm: 'center' },
        gap: 2,
      }}
    >
      {/* Cover and name */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, minWidth: 0 }}>
        <GameCover game={game} width={68} />
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h6" component="h2" sx={{ lineHeight: 1.3 }}>{name}</Typography>
          <Typography variant="body2" color="text.secondary">{details}</Typography>
        </Box>
      </Box>

      {/* Status, rating and remove */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5 }, width: { sm: 340 } }}>
        <StatusDropdown
          value={entry.status}
          onChange={(status) => onStatusChange(entry.gameId, status)}
        />
        <RatingDropdown
          value={entry.rating ?? 0}
          onChange={(rating) => onRatingChange(entry.gameId, rating)}
        />
        <Tooltip title="Remove from list">
          <IconButton onClick={() => onRemove(entry.gameId, name)} aria-label={`Remove ${name}`}>
            <DeleteOutlineIcon />
          </IconButton>
        </Tooltip>
      </Box>
    </Paper>
  );
};

export default UserGameItem;
