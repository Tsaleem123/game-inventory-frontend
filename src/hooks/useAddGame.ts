import { addToUserList } from '../api/userGames';
import { getToken } from '../auth/session';
import { useNotify } from '../notifications/useNotify';
import type { Game } from '../types/Game';

/** Returns a function that saves a game to the user's list and shows the result. */
export function useAddGame() {
  const notify = useNotify();

  return async (game: Game) => {
    const token = getToken();
    if (!token) {
      notify('Please log in to add games to your list.', 'info');
      return;
    }
    try {
      await addToUserList(token, game.id, 'To be played', 0);
      notify(`${game.name} added to your list!`, 'success');
    } catch {
      notify('Failed to add game. It might already be in your list.', 'error');
    }
  };
}
