import type { Game } from '../types/Game';

/** IGDB sends tiny "t_thumb" image links. Swap the size to get a sharper image. */
const resizeImage = (url: string, size: string) =>
  `https:${url.replace('t_thumb', size)}`;

export const toCoverUrl = (url: string) => resizeImage(url, 't_cover_big');
export const toScreenshotUrl = (url: string) => resizeImage(url, 't_screenshot_med');

/** Release year, or null when the date is unknown. */
export const getReleaseYear = (game: Game) =>
  game.first_release_date
    ? new Date(game.first_release_date * 1000).getFullYear()
    : null;
