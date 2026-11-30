import React, {useState} from 'react'
import {render} from 'react-dom'
import {useCombobox} from 'downshift'
import {menuStyles, comboboxStyles} from '../../shared'
import {books, bookToString, filterBooks} from '../books'

function DropdownCombobox() {
  const [inputItems, setInputItems] = useState(books)
  const [selectedItems, setSelectedItems] = useState([])
  const {
    isOpen,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    getInputProps,
    highlightedIndex,
    getItemProps,
  } = useCombobox({
    items: inputItems,
    itemToString: bookToString,
    onSelectedItemChange: ({selectedItem}) => {
      if (!selectedItem) {
        return
      }
      setSelectedItems((previous) =>
        previous.includes(selectedItem)
          ? previous.filter((item) => item !== selectedItem)
          : [...previous, selectedItem],
      )
    },
    selectedItem: null,
    stateReducer(state, {changes, type}) {
      if (type === useCombobox.stateChangeTypes.InputBlur) {
        return {...changes, selectedItem: state.selectedItem, inputValue: ''}
      }
      if (changes.selectedItem) {
        return {
          ...changes,
          isOpen: true,
          highlightedIndex: books.indexOf(changes.selectedItem),
          inputValue: '',
        }
      }
      return changes
    },
    onInputValueChange: ({inputValue}) => {
      setInputItems(filterBooks(inputValue))
    },
  })
  const placeholderText = selectedItems.length
    ? `${selectedItems.length} books selected`
    : 'Select books'
  return (
    <div>
      <label {...getLabelProps()}>Choose your favorite books</label>
      <div style={comboboxStyles}>
        <input placeholder={placeholderText} {...getInputProps()} />
        <button
          type="button"
          {...getToggleButtonProps()}
          aria-label="toggle menu"
        >
          &#8595;
        </button>
      </div>
      <ul
        {...getMenuProps({'aria-multiselectable': true})}
        style={menuStyles}
        hidden={!isOpen}
      >
        {isOpen &&
          inputItems.map((item, index) => (
            <li
              style={
                highlightedIndex === index ? {backgroundColor: '#bde4ff'} : {}
              }
              key={item.id}
              {...getItemProps({
                item,
                index,
                'aria-selected': selectedItems.includes(item),
              })}
            >
              <span aria-hidden="true">
                {selectedItems.includes(item) ? '✓ ' : ''}
              </span>
              {item.title} — {item.author}
            </li>
          ))}
      </ul>
    </div>
  )
}

render(<DropdownCombobox />, document.getElementById('root'))
