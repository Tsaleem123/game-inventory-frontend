import { Box, Tooltip } from '@mui/material';

interface Props {
  score: number;
  /** Text before the number, e.g. "Critics". */
  label?: string;
  /** Extra detail shown on hover, e.g. "40 critic reviews". */
  tooltip?: string;
}

/** Green for good, amber for mixed, red for poor. */
function scoreColor(score: number): string {
  if (score >= 75) return '#7bd88f';
  if (score >= 50) return '#f2c063';
  return '#f28b82';
}

/** Small dark badge showing a 0-100 score. */
const ScoreBadge = ({ score, label, tooltip = '' }: Props) => (
  <Tooltip title={tooltip}>
    <Box
      component="span"
      sx={{
        px: 1,
        py: 0.25,
        borderRadius: 1,
        fontSize: 13,
        bgcolor: 'rgba(0, 0, 0, 0.75)',
      }}
    >
      {label && `${label} `}
      <Box component="strong" sx={{ color: scoreColor(score) }}>
        {Math.round(score)}
      </Box>
    </Box>
  </Tooltip>
);

export default ScoreBadge;
