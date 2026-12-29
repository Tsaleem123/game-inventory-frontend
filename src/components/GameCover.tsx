import { Box } from '@mui/material';
import ImageNotSupportedIcon from '@mui/icons-material/ImageNotSupportedOutlined';
import type { Game } from '../types/Game';
import { toCoverUrl } from '../utils/game';

interface Props {
  game: Game | null;
  /** Any CSS width, e.g. 96 or "100%". Height follows from the 3:4 shape. */
  width: number | string;
}

/** Cover art, or a placeholder icon when the game has no image. */
const GameCover = ({ game, width }: Props) => (
  <Box
    sx={{
      width,
      aspectRatio: '3 / 4',
      flexShrink: 0,
      borderRadius: 1,
      overflow: 'hidden',
      display: 'grid',
      placeItems: 'center',
      bgcolor: 'action.hover',
    }}
  >
    {game?.cover ? (
      <Box
        component="img"
        src={toCoverUrl(game.cover.url)}
        alt={`${game.name} cover`}
        loading="lazy"
        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    ) : (
      <ImageNotSupportedIcon sx={{ fontSize: 36, color: 'text.disabled' }} />
    )}
  </Box>
);

export default GameCover;
