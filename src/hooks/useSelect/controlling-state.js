import React, {useState} from 'react'
import {render} from 'react-dom'
import {useSelect} from 'downshift'
import {menuStyles} from '../../shared'
import {books, bookToString} from '../books'

function DropdownSelect({label, selectedItem, handleSelectedItemChange}) {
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
    selectedItem,
    onSelectedItemChange: handleSelectedItemChange,
  })
  return (
    <div>
      <label {...getLabelProps()}>{label}</label>
      <button type="button" {...getToggleButtonProps()}>
        {selectedItem ? selectedItem.title : 'Select a book'}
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
function ControlledComboboxes() {
  const [selectedItem, setSelectedItem] = useState(null)
  function handleSelectedItemChange({selectedItem}) {
    setSelectedItem(selectedItem)
  }
  return (
    <div>
      <DropdownSelect
        label="First book picker"
        selectedItem={selectedItem}
        handleSelectedItemChange={handleSelectedItemChange}
      />
      <DropdownSelect
        label="Second book picker"
        selectedItem={selectedItem}
        handleSelectedItemChange={handleSelectedItemChange}
      />
    </div>
  )
}

render(<ControlledComboboxes />, document.getElementById('root'))
