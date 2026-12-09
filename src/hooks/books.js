export const books = [
  {id: 'book-1', author: 'Harper Lee', title: 'To Kill a Mockingbird'},
  {id: 'book-2', author: 'Lev Tolstoy', title: 'War and Peace'},
  {id: 'book-3', author: 'Fyodor Dostoevsky', title: 'The Idiot'},
  {id: 'book-4', author: 'Oscar Wilde', title: 'The Picture of Dorian Gray'},
  {id: 'book-5', author: 'George Orwell', title: '1984'},
  {id: 'book-6', author: 'Jane Austen', title: 'Pride and Prejudice'},
  {id: 'book-7', author: 'Marcus Aurelius', title: 'Meditations'},
  {
    id: 'book-8',
    author: 'Fyodor Dostoevsky',
    title: 'The Brothers Karamazov',
  },
  {id: 'book-9', author: 'Lev Tolstoy', title: 'Anna Karenina'},
  {id: 'book-10', author: 'Fyodor Dostoevsky', title: 'Crime and Punishment'},
]

export function bookToString(book) {
  return book ? book.title : ''
}

export function filterBooks(inputValue, items = books) {
  const query = inputValue.toLowerCase()
  return items.filter(
    (book) =>
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query),
  )
}
