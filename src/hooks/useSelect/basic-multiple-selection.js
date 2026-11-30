import React, {useState} from 'react'
import {render} from 'react-dom'
import {useSelect} from 'downshift'
import {menuStyles} from '../../shared'
import {books, bookToString} from '../books'

function stateReducer(state, {changes, type}) {
  if (type === useSelect.stateChangeTypes.ToggleButtonBlur) {
    return {...changes, selectedItem: state.selectedItem}
  }
  if (changes.selectedItem) {
    return {
      ...changes,
      isOpen: true,
      highlightedIndex: books.indexOf(changes.selectedItem),
    }
  }
  return changes
}
function DropdownSelect() {
  const [selectedItems, setSelectedItems] = useState([])
  const {
    isOpen,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    highlightedIndex,
    getItemProps,
  } = useSelect({
    items: books,
    itemToString: bookToString,
    stateReducer,
    selectedItem: null,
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
  })
  const buttonText = selectedItems.length
    ? `${selectedItems.length} books selected`
    : 'Select books'
  return (
    <div>
      <label {...getLabelProps()}>Choose your favorite books</label>
      <button type="button" {...getToggleButtonProps()}>
        {buttonText}
      </button>
      <ul
        {...getMenuProps({'aria-multiselectable': true})}
        style={menuStyles}
        hidden={!isOpen}
      >
        {isOpen &&
          books.map((item, index) => (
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

render(<DropdownSelect />, document.getElementById('root'))
