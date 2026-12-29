import { IconButton, InputAdornment, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';

interface Props {
  value: string;
  onChange: (value: string) => void;
  /** Hint text, also read out by screen readers. */
  placeholder: string;
}

/** Search input with a magnifier icon and a clear button. */
const SearchBar = ({ value, onChange, placeholder }: Props) => (
  <TextField
    fullWidth
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    slotProps={{
      htmlInput: { 'aria-label': placeholder },
      input: {
        sx: { bgcolor: 'background.paper' },
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
        endAdornment: value && (
          <InputAdornment position="end">
            <IconButton edge="end" onClick={() => onChange('')} aria-label="Clear search">
              <CloseIcon />
            </IconButton>
          </InputAdornment>
        ),
      },
    }}
  />
);

export default SearchBar;
