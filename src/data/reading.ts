// Shared reading and listening details for /now and the homepage.
// Covers come from Penguin UK, 100startup.com and Dan Brown’s press kit.
import zeroToOneCover from '../assets/reading/zero-to-one.jpg';
import startupCover from '../assets/reading/the-100-startup.jpg';
import secretsCover from '../assets/reading/the-secret-of-secrets.jpg';
export const currentBooks = [
  { title: 'Zero to One', author: 'Peter Thiel', cover: zeroToOneCover, infoUrl: 'https://www.penguin.co.uk/books/419711/zero-to-one-by-masters-peter-thiel-with-blake/9780753555200' },
  { title: 'The $100 Startup', author: 'Chris Guillebeau', cover: startupCover, infoUrl: 'https://www.100startup.com/' },
];
export const festiveBook = { title: 'The Secret of Secrets', author: 'Dan Brown', cover: secretsCover, infoUrl: 'https://www.penguinrandomhouse.com/books/670325/the-secret-of-secrets-by-dan-brown/hardcover/' };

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
