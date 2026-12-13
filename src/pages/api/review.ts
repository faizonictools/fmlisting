import type { APIRoute } from 'astro';
import { handleSubmission } from '../../lib/submissions';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  return handleSubmission('review', request, locals, ['listing_slug', 'name', 'email', 'message']);
};
