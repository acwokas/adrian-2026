// Shared reading and listening details for /now and the homepage.
export const currentBooks = [
  { title: 'Zero to One', author: 'Peter Thiel' },
  { title: 'The $100 Startup', author: 'Chris Guillebeau' },
];
export const festiveBook = { title: 'The Secret of Secrets', author: 'Dan Brown' };

export const podcasts = [
  { name: 'The Rest Is Politics', url: 'https://therestispolitics.com/' },
  { name: 'Uncanny Valley', url: 'https://www.wired.com/podcast/uncanny-valley/' },
  { name: 'Talk of the Devils', url: 'https://podfollow.com/talk-of-the-devils/view' },
  { name: 'Entrepreneurship Unplugged in Southeast Asia', host: 'Paddy Tan', url: 'https://open.spotify.com/show/6BkRRUDQz6t2XkRkiAY6Y5?si=fe2761aff97648fd' },
];
export const regularAuthor = { name: 'Rory Sutherland', url: 'https://www.youtube.com/@rorysutherlandsmadmasters' };
export function digestReadingLine(): string {
  return `Reading: ${currentBooks.map(book => `${book.title} by ${book.author}`).join(' and ')}. Festive reading: ${festiveBook.title} by ${festiveBook.author}.`;
}

export const currentMusic = { name: 'In Search of Sunrise', url: 'https://open.spotify.com/playlist/6IpR5LLAjy2jKzEKqxcEmo?si=84720ee6207245eb' };
