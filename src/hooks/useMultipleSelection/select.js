import React from 'react'
import {render} from 'react-dom'
import {useSelect, useMultipleSelection} from 'downshift'
import {
  menuMultipleStyles,
  selectedItemStyles,
  selectedItemIconStyles,
} from '../../shared'
import {books, bookToString} from '../books'

const initialSelectedItems = books.slice(0, 2)

function DropdownMultipleSelect() {
  const {
    getSelectedItemProps,
    getDropdownProps,
    addSelectedItem,
    removeSelectedItem,
    selectedItems,
  } = useMultipleSelection({initialSelectedItems})
  const items = books.filter((book) => !selectedItems.includes(book))
  const {
    isOpen,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    highlightedIndex,
    getItemProps,
  } = useSelect({
    selectedItem: null,
    items,
    onSelectedItemChange({selectedItem}) {
      if (selectedItem) addSelectedItem(selectedItem)
    },
    itemToString: bookToString,
    stateReducer(state, {changes, type}) {
      if (type === useSelect.stateChangeTypes.ToggleButtonBlur) {
        return {...changes, selectedItem: state.selectedItem}
      }
      if (changes.selectedItem) {
        const hasMoreBooks = selectedItems.length + 1 < books.length
        return {
          ...changes,
          isOpen: hasMoreBooks,
          highlightedIndex: hasMoreBooks ? 0 : -1,
        }
      }
      return changes
    },
  })
  return (
    <div>
      <label {...getLabelProps()}>Choose your favorite books</label>
      {selectedItems.map((selectedItem, index) => (
        <span
          style={selectedItemStyles}
          key={selectedItem.id}
          {...getSelectedItemProps({selectedItem, index})}
        >
          {selectedItem.title}
          <button
            type="button"
            tabIndex={-1}
            aria-label={`Remove ${selectedItem.title}`}
            style={selectedItemIconStyles}
            onClick={(event) => {
              event.stopPropagation()
              removeSelectedItem(selectedItem)
            }}
          >
            &#10005;
          </button>
        </span>
      ))}
      <button
        type="button"
        {...getToggleButtonProps(getDropdownProps({preventKeyAction: isOpen}))}
      >
        Select a book
      </button>
      <ul {...getMenuProps()} style={menuMultipleStyles} hidden={!isOpen}>
        {isOpen &&
          items.map((item, index) => (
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

render(<DropdownMultipleSelect />, document.getElementById('root'))
