import React from 'react'
import {render} from 'react-dom'
import {useSelect} from 'downshift'

const books = [
  {title: 'Piranesi', onLoan: false},
  {title: 'War and Peace', onLoan: true},
  {title: 'Middlemarch', onLoan: false},
]

function AvailableBookSelect() {
  const {
    isOpen,
    selectedItem,
    highlightedIndex,
    getLabelProps,
    getToggleButtonProps,
    getMenuProps,
    getItemProps,
  } = useSelect({
    items: books,
    itemToString: (book) => (book ? book.title : ''),
    isItemDisabled: (book) => book.onLoan,
  })

  return (
    <div>
      <label {...getLabelProps()}>Choose a book to borrow</label>
      <button type="button" {...getToggleButtonProps()}>
        {selectedItem ? selectedItem.title : 'Select a book'}
      </button>
      <ul {...getMenuProps()} hidden={!isOpen}>
        {isOpen &&
          books.map((book, index) => (
            <li
              key={book.title}
              style={{
                textDecoration:
                  highlightedIndex === index ? 'underline' : undefined,
                fontStyle: book.onLoan ? 'italic' : undefined,
              }}
              {...getItemProps({item: book, index})}
            >
              {book.title}
              {book.onLoan && ' (on loan)'}
            </li>
          ))}
      </ul>
    </div>
  )
}

render(<AvailableBookSelect />, document.getElementById('root'))
