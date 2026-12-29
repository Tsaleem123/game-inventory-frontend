/** A game saved in the user's list. */
export interface UserGameEntry {
  gameId: number;
  status: string;
  rating: number | null;
}
