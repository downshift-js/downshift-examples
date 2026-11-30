import React, {useState} from 'react'
import {render} from 'react-dom'
import {useCombobox} from 'downshift'
import {menuStyles, comboboxStyles} from '../../shared'
import {books, bookToString, filterBooks} from '../books'

function DropdownCombobox({label, selectedItem, handleSelectedItemChange}) {
  const [inputItems, setInputItems] = useState(books)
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
    selectedItem,
    onSelectedItemChange: handleSelectedItemChange,
    onStateChange({type, isOpen, inputValue}) {
      if (type === useCombobox.stateChangeTypes.InputChange) {
        setInputItems(filterBooks(inputValue))
      } else if (isOpen === false) {
        setInputItems(books)
      }
    },
  })
  return (
    <div>
      <label {...getLabelProps()}>{label}</label>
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
          inputItems.map((item, index) => (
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
function ControlledComboboxes() {
  const [selectedItem, setSelectedItem] = useState(null)
  function handleSelectedItemChange({selectedItem}) {
    setSelectedItem(selectedItem)
  }
  return (
    <div>
      <DropdownCombobox
        label="First book picker"
        selectedItem={selectedItem}
        handleSelectedItemChange={handleSelectedItemChange}
      />
      <DropdownCombobox
        label="Second book picker"
        selectedItem={selectedItem}
        handleSelectedItemChange={handleSelectedItemChange}
      />
    </div>
  )
}

render(<ControlledComboboxes />, document.getElementById('root'))
