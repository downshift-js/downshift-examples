import React from 'react'
import {render} from 'react-dom'
import Downshift from 'downshift'
import {menuStyles, comboboxStyles} from '../../shared'

import {bookToString, filterBooks} from '../../hooks/books'

render(
  <Downshift itemToString={bookToString}>
    {({
      getInputProps,
      getItemProps,
      getMenuProps,
      getLabelProps,
      getToggleButtonProps,
      inputValue,
      highlightedIndex,
      selectedItem,
      isOpen,
    }) => (
      <div style={comboboxStyles}>
        <label {...getLabelProps()}>Favorite book</label>
        <input {...getInputProps()} />
        <button
          type="button"
          {...getToggleButtonProps()}
          aria-label={'toggle menu'}
        >
          &#8595;
        </button>
        <ul {...getMenuProps()} style={menuStyles} hidden={!isOpen}>
          {isOpen &&
            filterBooks(inputValue || '').map((item, index) => (
              <li
                key={item.id}
                {...getItemProps({
                  item,
                  index,
                  style: {
                    backgroundColor:
                      highlightedIndex === index ? 'lightgray' : 'white',
                    fontWeight: selectedItem === item ? 'bold' : 'normal',
                  },
                })}
              >
                {item.title} — {item.author}
              </li>
            ))}
        </ul>
      </div>
    )}
  </Downshift>,
  document.getElementById('root'),
)
