import React from 'react'
import {render} from 'react-dom'
import {useTagGroup, useCombobox} from 'downshift'

import {
  items as elements,
  tagGroupStyle,
  tagRemoveButtonStyle,
  tagStyle,
  activeTagStyle,
  comboboxStyles,
  menuStyles,
} from '../../shared'

function TagGroup() {
  const initialItems = elements.slice(0, 5)

  const [inputValue, setInputValue] = React.useState('')
  const {
    addItem,
    getTagProps,
    getTagRemoveProps,
    getTagGroupProps,
    items,
    activeIndex,
  } = useTagGroup({initialItems})
  const itemsToAdd = elements.filter(
    (item) =>
      !items.includes(item) &&
      (inputValue === '' ||
        item.toLowerCase().startsWith(inputValue.toLowerCase())),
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
      // Moving focus to a tag closes the menu without adding the highlighted item.
      if (type === useCombobox.stateChangeTypes.InputBlur) {
        return {
          ...changes,
          selectedItem: state.selectedItem,
          inputValue: state.inputValue,
        }
      }
      if (changes.selectedItem) {
        return {...changes, inputValue: '', highlightedIndex: 0, isOpen: true}
      }
      return changes
    },
  })
  return (
    <div>
      <div
        {...getTagGroupProps({'aria-label': 'Selected elements'})}
        style={tagGroupStyle}
      >
        {items.map((item, index) => (
          <span
            key={item}
            {...getTagProps({index, 'aria-label': item})}
            style={{
              ...tagStyle,
              ...(activeIndex === index ? activeTagStyle : {}),
            }}
          >
            {item}
            <button
              type="button"
              {...getTagRemoveProps({index, 'aria-label': 'remove'})}
              style={tagRemoveButtonStyle}
            >
              &#10005;
            </button>
          </span>
        ))}
      </div>
      <label {...getLabelProps()}>Choose an element:</label>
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
              key={`${item}${index}`}
              {...getItemProps({item, index})}
            >
              {item}
            </li>
          ))}
      </ul>
    </div>
  )
}

render(<TagGroup />, document.getElementById('root'))
