// Who the blog belongs to. The address, read key and secrets are environment variables (see .env.example).
export default {
  name: 'My blog',
  description: 'Notes and stories, published from Tamable.',
  author: 'Your name',
  locale: 'en',
  // Fallback for SITE_URL: the canonical address, with no trailing slash.
  url: 'https://example.com',
  // Leave any of these empty to hide it.
  links: {
    x: '',
    github: '',
    email: '',
  },
  // The signup form, which shows only while signups are on for this site in Tamable (Settings › Sites).
  newsletter: {
    title: 'Get new posts by email',
    text: 'New posts from this blog, in your inbox. Unsubscribe whenever you like.',
  },
  // Turn on when moving from Ghost: its /{slug}/, /tag/, /author/ and /rss/ addresses get 301s.
  ghostRedirects: false,
}
