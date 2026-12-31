import { newsletterRoute } from '@tamable/blog-kit/newsletter'
import type { APIRoute } from 'astro'
import { TAMABLE_API_URL, TAMABLE_IP_HEADER, TAMABLE_READ_KEY } from 'astro:env/server'

export const prerender = false

// The signup form's route: whether signups are open, and passing one on to Tamable without showing browsers the key.
const newsletter = newsletterRoute({ apiUrl: TAMABLE_API_URL, readKey: TAMABLE_READ_KEY ?? '', ipHeader: TAMABLE_IP_HEADER })

export const GET: APIRoute = () => newsletter.GET()
export const POST: APIRoute = ({ request }) => newsletter.POST(request)
