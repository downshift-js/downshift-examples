import React from 'react'
import {render} from 'react-dom'
import {useTagGroup, useCombobox} from 'downshift'

import {
  tagGroupStyle,
  tagRemoveButtonStyle,
  tagStyle,
  activeTagStyle,
  comboboxStyles,
  menuStyles,
} from '../../shared'
import {books, bookToString, filterBooks} from '../books'

const initialItems = books.slice(0, 2)

function TagGroup() {
  const [inputValue, setInputValue] = React.useState('')
  const {
    addItem,
    getTagProps,
    getTagCellProps,
    getTagRemoveProps,
    getTagGroupProps,
    items,
    activeIndex,
  } = useTagGroup({initialItems})
  const itemsToAdd = filterBooks(inputValue).filter(
    (book) => !items.includes(book),
  )
  const {
    isOpen,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    getInputProps,
    highlightedIndex,
    getItemProps,
  } = useCombobox({
    items: itemsToAdd,
    itemToString: bookToString,
    selectedItem: null,
    inputValue,
    onInputValueChange: ({inputValue}) => {
      setInputValue(inputValue)
    },
    onSelectedItemChange({selectedItem}) {
      if (selectedItem) {
        addItem(selectedItem)
      }
    },
    stateReducer(state, {changes, type}) {
      if (type === useCombobox.stateChangeTypes.InputBlur) {
        return {
          ...changes,
          selectedItem: state.selectedItem,
          inputValue: state.inputValue,
        }
      }
      if (changes.selectedItem) {
        const hasMoreBooks = items.length + 1 < books.length
        return {
          ...changes,
          inputValue: '',
          isOpen: hasMoreBooks,
          highlightedIndex: hasMoreBooks ? 0 : -1,
        }
      }
      return changes
    },
  })
  return (
    <div>
      <label {...getLabelProps()}>Choose your favorite book</label>
      <div
        {...getTagGroupProps({'aria-label': 'Selected books'})}
        style={tagGroupStyle}
      >
        {items.map((item, index) => (
          <span
            key={item.id}
            {...getTagProps({index, 'aria-label': item.title})}
            style={{
              ...tagStyle,
              ...(activeIndex === index ? activeTagStyle : {}),
            }}
          >
            <span {...getTagCellProps()}>
              {item.title}
              <button
                type="button"
                {...getTagRemoveProps({index, 'aria-label': 'remove'})}
                style={tagRemoveButtonStyle}
              >
                &#10005;
              </button>
            </span>
          </span>
        ))}
      </div>
      <div style={comboboxStyles}>
        <input {...getInputProps()} />
        <button
          type="button"
          {...getToggleButtonProps()}
          aria-label="toggle menu"
        >
          &#8595;
        </button>
      </div>
      <ul {...getMenuProps()} style={menuStyles} hidden={!isOpen}>
        {isOpen &&
          itemsToAdd.map((item, index) => (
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

render(<TagGroup />, document.getElementById('root'))
