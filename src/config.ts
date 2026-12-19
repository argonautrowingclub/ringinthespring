// Page settings.

/**
 * Keep search engines away until launch.
 * Set to false to let the site be indexed.
 */
export const NOINDEX = true;

export const TITLE = 'Ring in the Spring: indoor rowing relay, Toronto, February 27, 2027';

export const DESCRIPTION =
  'Ring in the Spring is an indoor rowing relay: four people, one shared erg, 8,000 metres, at Argonaut Rowing Club, Toronto, on Saturday, February 27, 2027.';

/**
 * Mailing list (Supabase Edge Functions in the "boathouse" project).
 * No keys are needed: the functions only accept requests from
 * ringinthespring.com, www.ringinthespring.com and localhost:4321.
 * See docs/mailing-list.md.
 */
export const FUNCTIONS_URL = 'https://fzxojkbzgtzylkogqidy.supabase.co/functions/v1';
export const MAILING_LIST = 'ring-in-the-spring';
