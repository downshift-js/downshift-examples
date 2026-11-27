import React, {useState} from 'react'
import {render} from 'react-dom'
import {useSelect} from 'downshift'
import {items, menuStyles, toggleElementStyles} from '../../shared'

function stateReducer(state, actionAndChanges) {
  const {changes, type} = actionAndChanges
  switch (type) {
    case useSelect.stateChangeTypes.ToggleButtonKeyDownEnter:
    case useSelect.stateChangeTypes.ToggleButtonKeyDownSpaceButton:
    case useSelect.stateChangeTypes.ItemClick:
      return {
        ...changes,
        isOpen: true, // keep menu open after selection.
        highlightedIndex: state.highlightedIndex,
      }
    case useSelect.stateChangeTypes.ToggleButtonBlur:
      return {...changes, selectedItem: state.selectedItem}
    default:
      return changes
  }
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
    items,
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
    ? `${selectedItems.length} elements selected`
    : 'Elements'
  return (
    <div>
      <label {...getLabelProps()}>Choose an element:</label>
      <div style={toggleElementStyles} {...getToggleButtonProps()}>
        {buttonText}
      </div>
      <ul
        {...getMenuProps({'aria-multiselectable': true})}
        style={menuStyles}
        hidden={!isOpen}
      >
        {isOpen &&
          items.map((item, index) => (
            <li
              style={
                highlightedIndex === index ? {backgroundColor: '#bde4ff'} : {}
              }
              key={item}
              {...getItemProps({
                item,
                index,
                'aria-selected': selectedItems.includes(item),
              })}
            >
              <span aria-hidden="true">
                {selectedItems.includes(item) ? '✓ ' : ''}
              </span>
              {item}
            </li>
          ))}
      </ul>
    </div>
  )
}

render(<DropdownSelect />, document.getElementById('root'))
