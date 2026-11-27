import React from 'react'
import {render} from 'react-dom'
import {useTagGroup, useSelect} from 'downshift'

import {
  items as elements,
  tagGroupStyle,
  tagRemoveButtonStyle,
  tagStyle,
  activeTagStyle,
  toggleElementStyles,
  menuStyles,
} from '../../shared'

function TagGroup() {
  const initialItems = elements.slice(0, 5)
  const {
    addItem,
    getTagProps,
    getTagRemoveProps,
    getTagGroupProps,
    items,
    activeIndex,
  } = useTagGroup({initialItems})
  const itemsToAdd = elements.filter((item) => !items.includes(item))
  const {
    isOpen,
    selectedItem,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    highlightedIndex,
    getItemProps,
  } = useSelect({
    items: itemsToAdd,
    selectedItem: null,
    onSelectedItemChange({selectedItem}) {
      if (selectedItem) {
        addItem(selectedItem)
      }
    },
    stateReducer(state, {changes, type}) {
      // Moving focus to a tag closes the menu without adding the highlighted item.
      if (type === useSelect.stateChangeTypes.ToggleButtonBlur) {
        return {...changes, selectedItem: state.selectedItem}
      }
      if (changes.selectedItem) {
        return {...changes, highlightedIndex: 0, isOpen: true}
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
      <label {...getLabelProps()}>Choose elements:</label>
      <div style={toggleElementStyles} {...getToggleButtonProps()}>
        {selectedItem ?? 'Elements'}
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
