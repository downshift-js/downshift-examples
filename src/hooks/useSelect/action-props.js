import React from 'react'
import {render} from 'react-dom'
import {useSelect} from 'downshift'
import {menuStyles} from '../../shared'
import {books, bookToString} from '../books'

function DropdownSelect() {
  const {
    isOpen,
    selectedItem,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    highlightedIndex,
    getItemProps,
    openMenu,
    closeMenu,
    selectItem,
  } = useSelect({items: books, itemToString: bookToString})
  return (
    <div
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') closeMenu()
      }}
    >
      <label {...getLabelProps()}>Choose your favorite book</label>
      <button
        type="button"
        {...getToggleButtonProps({
          onPointerEnter(event) {
            if (event.pointerType === 'mouse') openMenu()
          },
        })}
      >
        {selectedItem ? selectedItem.title : 'Select a book'}
      </button>
      <button
        type="button"
        onClick={() => selectItem(null)}
        aria-label="clear selection"
      >
        &#215;
      </button>
      <ul {...getMenuProps()} style={menuStyles} hidden={!isOpen}>
        {isOpen &&
          books.map((item, index) => (
            <li
              style={
                highlightedIndex === index ? {backgroundColor: '#bde4ff'} : {}
              }
              key={item.id}
              {...getItemProps({item, index})}
            >
              {item.title} — {item.author}
            </li>
          ))}
      </ul>
    </div>
  )
}

render(<DropdownSelect />, document.getElementById('root'))
