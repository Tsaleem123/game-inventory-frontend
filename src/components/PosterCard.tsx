import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import GameCover from './GameCover';
import ScoreBadge from './ScoreBadge';
import type { Game } from '../types/Game';
import { getReleaseYear } from '../utils/game';

interface Props {
  game: Game;
  /** Optional position in a ranking, shown before the name. */
  rank?: number;
  onAdd: (game: Game) => void;
}

export const POSTER_WIDTH = 168;

/** Poster-style game card used in the Explore carousels. */
const PosterCard = ({ game, rank, onAdd }: Props) => {
  const score = game.total_rating ?? game.rating;

  return (
    <Box sx={{ width: POSTER_WIDTH, flexShrink: 0, scrollSnapAlign: 'start' }}>
      <Box sx={{ position: 'relative' }}>
        <GameCover game={game} width="100%" />

        {score != null && (
          <Box sx={{ position: 'absolute', bottom: 8, left: 8 }}>
            <ScoreBadge score={score} />
          </Box>
        )}

        <Tooltip title="Add to my list">
          <IconButton
            size="small"
            onClick={() => onAdd(game)}
            aria-label={`Add ${game.name} to my list`}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              bgcolor: 'rgba(0, 0, 0, 0.75)',
              '&:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' },
            }}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      <Typography variant="body2" sx={{ mt: 1, fontWeight: 600, lineHeight: 1.3 }}>
        {rank && (
          <Box component="span" sx={{ color: 'primary.main', mr: 0.75 }}>{rank}</Box>
        )}
        {game.name}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {getReleaseYear(game)}
      </Typography>
    </Box>
  );
};

export default PosterCard;
