import { MenuItem, TextField } from '@mui/material';
import { STATUS_OPTIONS, matchStatus } from '../utils/status';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

/** Dropdown for a game's play status. */
const StatusDropdown = ({ value, onChange }: Props) => (
  <TextField
    select
    fullWidth
    size="small"
    label="Status"
    value={matchStatus(value)}
    onChange={(e) => onChange(e.target.value)}
    sx={{ minWidth: 144 }} // fits "To be played" on phones
  >
    {STATUS_OPTIONS.map((option) => (
      <MenuItem key={option} value={option}>
        {option}
      </MenuItem>
    ))}
  </TextField>
);

export default StatusDropdown;
