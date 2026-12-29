import { useEffect, useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import CategoryPickerDialog from './CategoryPickerDialog';
import CategoryRow from './CategoryRow';
import EmptyState from './EmptyState';
import GameCarousel from './GameCarousel';
import Layout from './Layout';
import { getPopularGames, getAllCategories, type Category } from '../api/explore';
import { useAddGame } from '../hooks/useAddGame';
import type { Game } from '../types/Game';

/** How many categories are shown by default before the user customizes them. */
const DEFAULT_VISIBLE = 8;

/** Stable key for a category (type + id). */
const keyOf = (c: Category) => `${c.type}-${c.id}`;

/**
 * Explore page: a featured "Top 30 popular today" carousel followed by the
 * category carousels the user has chosen. Users pick which categories appear
 * via the "Choose categories" dialog.
 */
const ExplorePage = () => {
  const addGame = useAddGame();

  const [popular, setPopular] = useState<Game[]>([]);
  const [popularLoading, setPopularLoading] = useState(true);

  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [pickerOpen, setPickerOpen] = useState(false);

  // Load the featured popular games.
  useEffect(() => {
    let cancelled = false;
    getPopularGames(30)
      .then((data) => {
        if (!cancelled) setPopular(data);
      })
      .catch(() => {
        if (!cancelled) setPopular([]);
      })
      .finally(() => {
        if (!cancelled) setPopularLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Load every category once; default to showing the first few.
  useEffect(() => {
    let cancelled = false;
    getAllCategories()
      .then((cats) => {
        if (cancelled) return;
        setAllCategories(cats);
        setSelectedKeys(cats.slice(0, DEFAULT_VISIBLE).map(keyOf));
      })
      .catch(() => {
        if (!cancelled) setAllCategories([]);
      })
      .finally(() => {
        if (!cancelled) setCategoriesLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Keep the rendered order aligned with the curated ordering from the backend.
  const selectedCategories = allCategories.filter((c) =>
    selectedKeys.includes(keyOf(c))
  );

  return (
    <Layout>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          mb: 4,
        }}
      >
        <Typography variant="h4" component="h1">Explore</Typography>
        <Button
          variant="outlined"
          startIcon={<TuneIcon />}
          onClick={() => setPickerOpen(true)}
          disabled={allCategories.length === 0}
        >
          Choose categories
        </Button>
      </Box>

      <GameCarousel
        title="Top 30 popular today"
        games={popular}
        loading={popularLoading}
        onAdd={addGame}
        showRank
        autoPlay
      />

      {selectedCategories.map((category) => (
        <CategoryRow key={keyOf(category)} category={category} onAdd={addGame} />
      ))}

      {!categoriesLoading && allCategories.length === 0 && (
        <EmptyState
          title="Categories didn't load"
          message="Refresh the page to try again."
        />
      )}

      {allCategories.length > 0 && selectedCategories.length === 0 && (
        <EmptyState
          title="No categories selected"
          message="Pick a few to fill this page with games."
        >
          <Button variant="contained" onClick={() => setPickerOpen(true)}>
            Choose categories
          </Button>
        </EmptyState>
      )}

      <CategoryPickerDialog
        open={pickerOpen}
        categories={allCategories}
        selectedKeys={selectedKeys}
        onClose={() => setPickerOpen(false)}
        onApply={(keys) => {
          setSelectedKeys(keys);
          setPickerOpen(false);
        }}
      />
    </Layout>
  );
};

export default ExplorePage;
