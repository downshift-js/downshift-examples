import React from 'react'
import {render} from 'react-dom'
import {useTagGroup, useSelect} from 'downshift'

import {
  tagGroupStyle,
  tagRemoveButtonStyle,
  tagStyle,
  activeTagStyle,
  menuStyles,
} from '../../shared'
import {books, bookToString} from '../books'

const initialItems = books.slice(0, 2)

function TagGroup() {
  const {
    addItem,
    getTagProps,
    getTagCellProps,
    getTagRemoveProps,
    getTagGroupProps,
    items,
    activeIndex,
  } = useTagGroup({initialItems})
  const itemsToAdd = books.filter((item) => !items.includes(item))
  const {
    isOpen,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    highlightedIndex,
    getItemProps,
  } = useSelect({
    items: itemsToAdd,
    itemToString: bookToString,
    selectedItem: null,
    onSelectedItemChange({selectedItem}) {
      if (selectedItem) {
        addItem(selectedItem)
      }
    },
    stateReducer(state, {changes, type}) {
      if (type === useSelect.stateChangeTypes.ToggleButtonBlur) {
        return {...changes, selectedItem: state.selectedItem}
      }
      if (changes.selectedItem) {
        const hasMoreBooks = items.length + 1 < books.length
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
      <button type="button" {...getToggleButtonProps()}>
        Select a book
      </button>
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
