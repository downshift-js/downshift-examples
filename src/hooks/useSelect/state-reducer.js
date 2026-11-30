import React from 'react'
import {render} from 'react-dom'
import {useSelect} from 'downshift'
import {menuStyles} from '../../shared'

const sortOrders = ['Newest first', 'Oldest first', 'Title']

function SortOrderSelect() {
  const {
    isOpen,
    selectedItem,
    highlightedIndex,
    getLabelProps,
    getToggleButtonProps,
    getMenuProps,
    getItemProps,
  } = useSelect({
    items: sortOrders,
    stateReducer(state, {type, changes}) {
      if (
        !state.isOpen &&
        type === useSelect.stateChangeTypes.ToggleButtonKeyDownCharacter
      ) {
        return {
          ...changes,
          selectedItem:
            sortOrders[changes.highlightedIndex] || state.selectedItem,
          highlightedIndex: -1,
          isOpen: false,
        }
      }
      return changes
    },
  })

  return (
    <div>
      <label {...getLabelProps()}>Sort by</label>
      <button type="button" {...getToggleButtonProps()}>
        {selectedItem || 'Choose a sort order'}
      </button>
      <ul {...getMenuProps()} style={menuStyles} hidden={!isOpen}>
        {isOpen &&
          sortOrders.map((item, index) => (
            <li
              key={item}
              style={{
                textDecoration:
                  highlightedIndex === index ? 'underline' : undefined,
              }}
              {...getItemProps({item, index})}
            >
              {item}
            </li>
          ))}
      </ul>
    </div>
  )
}

render(<SortOrderSelect />, document.getElementById('root'))
