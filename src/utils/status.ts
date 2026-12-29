export const STATUS_OPTIONS = ['To be played', 'In Progress', 'Dropped', 'Finished'];

/**
 * Older entries were saved as "to be played" (lowercase).
 * This matches them to the option shown in the dropdown.
 */
export const matchStatus = (status: string) =>
  STATUS_OPTIONS.find((option) => option.toLowerCase() === status.toLowerCase()) ?? '';
