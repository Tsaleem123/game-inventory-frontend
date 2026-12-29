import { Box, Button, Chip, Paper, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import GameCover from './GameCover';
import ScoreBadge from './ScoreBadge';
import type { Game } from '../types/Game';
import { getReleaseYear, toScreenshotUrl } from '../utils/game';

interface Props {
  game: Game;
  onAdd: (game: Game) => void;
}

/** One search result: cover, details and an "Add to list" button. */
const GameListItem = ({ game, onAdd }: Props) => {
  const developer = game.involved_companies?.find((c) => c.developer)?.company.name;
  // Joins whichever details exist, e.g. "2015 · CD Projekt Red"
  const details = [getReleaseYear(game), developer].filter(Boolean).join(' · ');

  return (
    <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <GameCover game={game} width={104} />

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h6" component="h2" sx={{ lineHeight: 1.3 }}>
            {game.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">{details}</Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
            {game.rating != null && (
              <ScoreBadge
                label="Users"
                score={game.rating}
                tooltip={`${game.rating_count ?? 0} user ratings`}
              />
            )}
            {game.aggregated_rating != null && (
              <ScoreBadge
                label="Critics"
                score={game.aggregated_rating}
                tooltip={`${game.aggregated_rating_count ?? 0} critic reviews`}
              />
            )}
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
            {game.genres?.map((genre) => (
              <Chip key={genre.name} label={genre.name} size="small" />
            ))}
          </Box>
        </Box>

        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={() => onAdd(game)}
          sx={{
            alignSelf: 'flex-start',
            flexShrink: 0,
            display: { xs: 'none', sm: 'inline-flex' },
          }}
        >
          Add to list
        </Button>
      </Box>

      {game.summary && (
        <Typography variant="body2" color="text.secondary" sx={{ ...twoLinesSx, mt: 2 }}>
          {game.summary}
        </Typography>
      )}

      {game.platforms && (
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
          {game.platforms.map((p) => p.name).join(' · ')}
        </Typography>
      )}

      {game.screenshots && game.screenshots.length > 0 && (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, mt: 2 }}>
          {game.screenshots.slice(0, 3).map((shot, i) => (
            <Box
              key={shot.url}
              component="img"
              src={toScreenshotUrl(shot.url)}
              alt={`${game.name} screenshot ${i + 1}`}
              loading="lazy"
              sx={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: 1 }}
            />
          ))}
        </Box>
      )}

      {/* On phones the button gets its own full-width row */}
      <Button
        fullWidth
        variant="outlined"
        startIcon={<AddIcon />}
        onClick={() => onAdd(game)}
        sx={{ mt: 2, display: { xs: 'inline-flex', sm: 'none' } }}
      >
        Add to list
      </Button>
    </Paper>
  );
};

/** Cuts long text off after two lines. */
const twoLinesSx = {
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
} as const;

export default GameListItem;
