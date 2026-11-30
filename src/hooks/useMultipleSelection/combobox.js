import * as React from 'react'
import {render} from 'react-dom'
import {useCombobox, useMultipleSelection} from 'downshift'
import {
  menuMultipleStyles,
  comboboxStyles,
  comboboxWrapperStyles,
  selectedItemStyles,
  selectedItemIconStyles,
} from '../../shared'
import {books, bookToString, filterBooks} from '../books'

const initialSelectedItems = books.slice(0, 2)

function DropdownMultipleCombobox() {
  const [inputValue, setInputValue] = React.useState('')
  const {
    selectedItems,
    getSelectedItemProps,
    getDropdownProps,
    addSelectedItem,
    removeSelectedItem,
  } = useMultipleSelection({initialSelectedItems})
  const items = filterBooks(inputValue).filter(
    (book) => !selectedItems.includes(book),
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
    items,
    itemToString: bookToString,
    selectedItem: null,
    inputValue,
    onSelectedItemChange({selectedItem}) {
      if (selectedItem) addSelectedItem(selectedItem)
    },
    onInputValueChange: ({inputValue}) => setInputValue(inputValue),
    stateReducer(state, {changes, type}) {
      if (type === useCombobox.stateChangeTypes.InputBlur) {
        return {
          ...changes,
          selectedItem: state.selectedItem,
          inputValue: state.inputValue,
        }
      }
      if (changes.selectedItem) {
        const hasMoreBooks = selectedItems.length + 1 < books.length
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
      <label {...getLabelProps()}>Choose some books</label>
      <div style={comboboxWrapperStyles}>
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
        <div style={comboboxStyles}>
          <input
            {...getInputProps(getDropdownProps({preventKeyAction: isOpen}))}
          />
          <button
            type="button"
            {...getToggleButtonProps()}
            aria-label={'toggle menu'}
          >
            &#8595;
          </button>
        </div>
      </div>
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

render(<DropdownMultipleCombobox />, document.getElementById('root'))
