import { createClient } from 'microcms-js-sdk';

export const client = createClient({
  serviceDomain: import.meta.env.MICROCMS_SERVICE_DOMAIN,
  apiKey: import.meta.env.MICROCMS_API_KEY,
});

export type Tournament = {
  id: string;
  title: string;
  tour_name?: string;
  lake?: string;
  event_date?: string;
  winner?: string;
  winning_lure?: string;
  pattern_summary?: string;
  body?: string;
};
