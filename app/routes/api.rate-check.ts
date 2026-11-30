// POST /api/rate-check (resource route), called by Vercel Schedules with CRON_SECRET.
// All logic and the secret check live in lib/rateCheck.server.ts.
import type { Route } from './+types/api.rate-check';
import { handleRateCheck } from '../../lib/rateCheck.server';

export const loader = ({ request }: Route.LoaderArgs) => handleRateCheck(request); // → 401, or 405 for GET
export const action = ({ request }: Route.ActionArgs) => handleRateCheck(request);
