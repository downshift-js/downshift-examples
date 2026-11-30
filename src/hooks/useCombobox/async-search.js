import React from 'react'
import {render} from 'react-dom'
import {useCombobox} from 'downshift'

function searchBooks(query) {
  const books = [
    {id: 1, title: 'Piranesi'},
    {id: 2, title: 'Pride and Prejudice'},
    {id: 3, title: 'Middlemarch'},
  ]
  const delay = query.length === 1 ? 1200 : 250
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(books.filter((book) => book.title.toLowerCase().includes(query)))
    }, delay)
  })
}

function AsyncBookSearch() {
  const [inputValue, setInputValue] = React.useState('')
  const [booksByQuery, setBooksByQuery] = React.useState(() => new Map())
  const pendingQueries = React.useRef(new Set())
  const query = inputValue.trim().toLowerCase()
  const loading = query !== '' && !booksByQuery.has(query)
  const items = booksByQuery.get(query) || []

  React.useEffect(() => {
    const pending = pendingQueries.current
    // After unmount, outstanding searches no longer need to update this cache.
    return () => pending.clear()
  }, [])

  React.useEffect(() => {
    const pending = pendingQueries.current
    if (!loading || pending.has(query)) return

    pending.add(query)
    searchBooks(query).then((books) => {
      if (!pending.delete(query)) return
      setBooksByQuery((previous) => new Map(previous).set(query, books))
    })
  }, [query, loading])

  const {
    isOpen,
    highlightedIndex,
    getLabelProps,
    getInputProps,
    getMenuProps,
    getItemProps,
  } = useCombobox({
    items,
    inputValue,
    onInputValueChange: ({inputValue}) => setInputValue(inputValue),
    itemToKey: (book) => (book ? book.id : null),
    itemToString: (book) => (book ? book.title : ''),
  })

  return (
    <div>
      <label {...getLabelProps()}>Search for a book</label>
      <input {...getInputProps()} />
      <p role="status">
        {isOpen && loading && 'Searching…'}
        {isOpen && query && !loading && items.length === 0 && 'No books found.'}
      </p>
      <ul {...getMenuProps()} hidden={!isOpen}>
        {isOpen &&
          items.map((book, index) => (
            <li
              key={book.id}
              style={{
                textDecoration:
                  highlightedIndex === index ? 'underline' : undefined,
              }}
              {...getItemProps({item: book, index})}
            >
              {book.title}
            </li>
          ))}
      </ul>
    </div>
  )
}

render(<AsyncBookSearch />, document.getElementById('root'))
