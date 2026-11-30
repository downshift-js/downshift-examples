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
      getLabelProps,
      getMenuProps,
      getToggleButtonProps,
      isOpen,
      inputValue,
      highlightedIndex,
      selectedItem,
      getRootProps,
    }) => (
      <div>
        <label {...getLabelProps()}>Favorite book</label>
        <div
          style={comboboxStyles}
          {...getRootProps({}, {suppressRefError: true})}
        >
          <input {...getInputProps()} />
          <button
            type="button"
            {...getToggleButtonProps()}
            aria-label={'toggle menu'}
          >
            &#8595;
          </button>
        </div>
        <ul {...getMenuProps()} style={menuStyles} hidden={!isOpen}>
          {isOpen
            ? filterBooks(inputValue || '').map((item, index) => (
                <li
                  key={item.id}
                  {...getItemProps({
                    index,
                    item,
                    style: {
                      backgroundColor:
                        highlightedIndex === index ? 'lightgray' : 'white',
                      fontWeight: selectedItem === item ? 'bold' : 'normal',
                    },
                  })}
                >
                  {item.title} — {item.author}
                </li>
              ))
            : null}
        </ul>
      </div>
    )}
  </Downshift>,
  document.getElementById('root'),
)
