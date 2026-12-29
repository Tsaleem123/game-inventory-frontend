import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Chip,
  Typography,
} from '@mui/material';
import type { Category } from '../api/explore';

interface Props {
  open: boolean;
  categories: Category[];
  selectedKeys: string[];
  onClose: () => void;
  onApply: (keys: string[]) => void;
}

/** Stable key for a category (type + id). */
const keyOf = (c: Category) => `${c.type}-${c.id}`;

/**
 * Dialog that lets the user choose exactly which category carousels appear on
 * the Explore page. Selection is held in local temp state and only committed
 * when "Apply" is pressed, so cancelling discards changes.
 */
const CategoryPickerDialog = ({
  open,
  categories,
  selectedKeys,
  onClose,
  onApply,
}: Props) => {
  const [temp, setTemp] = useState<string[]>(selectedKeys);

  // Re-seed the working selection every time the dialog opens.
  useEffect(() => {
    if (open) setTemp(selectedKeys);
  }, [open, selectedKeys]);

  const toggle = (key: string) =>
    setTemp((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );

  const genres = categories.filter((c) => c.type === 'genre');
  const themes = categories.filter((c) => c.type === 'theme');

  const renderGroup = (label: string, list: Category[]) =>
    list.length > 0 && (
      <Box sx={{ mt: 2.5 }}>
        <Typography variant="subtitle2" color="text.secondary">{label}</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
          {list.map((c) => {
            const selected = temp.includes(keyOf(c));
            return (
              <Chip
                key={keyOf(c)}
                label={c.name}
                onClick={() => toggle(keyOf(c))}
                color={selected ? 'primary' : 'default'}
                variant={selected ? 'filled' : 'outlined'}
                aria-pressed={selected}
              />
            );
          })}
        </Box>
      </Box>
    );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Choose categories</DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
            {temp.length} selected
          </Typography>
          <Button size="small" onClick={() => setTemp(categories.map(keyOf))}>
            Select all
          </Button>
          <Button size="small" onClick={() => setTemp([])}>
            Clear
          </Button>
        </Box>

        {renderGroup('Genres', genres)}
        {renderGroup('Themes', themes)}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={() => onApply(temp)}>Apply</Button>
      </DialogActions>
    </Dialog>
  );
};

export default CategoryPickerDialog;
