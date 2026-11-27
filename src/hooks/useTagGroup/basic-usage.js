import React from 'react'
import {render} from 'react-dom'
import {useTagGroup} from 'downshift'

import {
  tagGroupStyle,
  tagRemoveButtonStyle,
  tagStyle,
  itemToAddStyle,
  activeTagStyle,
} from '../../shared'
import {books} from '../books'

function TagGroup() {
  const initialItems = books.slice(0, 5)
  const {
    addItem,
    getTagProps,
    getTagRemoveProps,
    getTagGroupProps,
    items,
    activeIndex,
  } = useTagGroup({initialItems})
  const itemsToAdd = books.filter((book) => !items.includes(book))

  return (
    <div>
      <div
        {...getTagGroupProps({'aria-label': 'Selected books'})}
        style={tagGroupStyle}
      >
        {items.map((book, index) => (
          <span
            key={book.id}
            {...getTagProps({index, 'aria-label': book.title})}
            style={{
              ...tagStyle,
              ...(activeIndex === index ? activeTagStyle : {}),
            }}
          >
            {book.title}
            <button
              type="button"
              {...getTagRemoveProps({index, 'aria-label': 'remove'})}
              style={tagRemoveButtonStyle}
            >
              &#10005;
            </button>
          </span>
        ))}
      </div>
      <div>Add more items:</div>
      <ul>
        {itemsToAdd.map((book) => (
          <li key={book.id}>
            <button
              type="button"
              style={itemToAddStyle}
              onClick={() => addItem(book)}
            >
              {book.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

render(<TagGroup />, document.getElementById('root'))
