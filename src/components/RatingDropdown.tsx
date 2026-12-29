import { MenuItem, TextField } from '@mui/material';

interface Props {
  /** 1-10, or 0 when the game has not been rated yet */
  value: number;
  onChange: (value: number) => void;
}

/** Dropdown for the user's own 1-10 rating. */
const RatingDropdown = ({ value, onChange }: Props) => (
  <TextField
    select
    fullWidth
    size="small"
    label="Rating"
    value={value}
    onChange={(e) => onChange(Number(e.target.value))}
  >
    <MenuItem value={0}>Not rated</MenuItem>
    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rating) => (
      <MenuItem key={rating} value={rating}>
        {rating} / 10
      </MenuItem>
    ))}
  </TextField>
);

export default RatingDropdown;
