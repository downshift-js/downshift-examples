import React from 'react'
import {render} from 'react-dom'
import {useSelect} from 'downshift'

function BookFilter() {
  const books = ['Piranesi', 'Middlemarch', 'Persuasion']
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
    stateReducer(state, {type, source, changes}) {
      if (
        type === useSelect.stateChangeTypes.ToggleButtonBlur &&
        source === 'outside'
      ) {
        return {...changes, selectedItem: state.selectedItem}
      }
      return changes
    },
  })

  return (
    <div>
      <button type="button" popovertarget="book-filter">
        Book filter
      </button>
      <p>Selected book: {selectedItem || 'None'}</p>
      <div id="book-filter" popover="auto">
        <label {...getLabelProps()}>Choose a book</label>
        <button type="button" {...getToggleButtonProps()}>
          {selectedItem || 'Select a book'}
        </button>
        <ul {...getMenuProps()} hidden={!isOpen}>
          {isOpen &&
            books.map((book, index) => (
              <li
                key={book}
                style={{
                  textDecoration:
                    highlightedIndex === index ? 'underline' : undefined,
                }}
                {...getItemProps({item: book, index})}
              >
                {book}
              </li>
            ))}
        </ul>
        <button
          type="button"
          popovertarget="book-filter"
          popovertargetaction="hide"
        >
          Done
        </button>
      </div>
    </div>
  )
}

render(<BookFilter />, document.getElementById('root'))
