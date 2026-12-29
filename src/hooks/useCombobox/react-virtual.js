import React from 'react'
import ReactDOM from 'react-dom'
import {defaultRangeExtractor, useVirtualizer} from '@tanstack/react-virtual'
import {useCombobox} from 'downshift'
import {comboboxStyles, menuStyles} from '../../shared'
import {bookToString, filterBooks} from '../books'
import {virtualBooks} from '../virtualBooks'

export default function App() {
  const [items, setItems] = React.useState(virtualBooks)
  const listRef = React.useRef()

  const {
    getInputProps,
    getItemProps,
    getLabelProps,
    getMenuProps,
    getToggleButtonProps,
    highlightedIndex,
    isOpen,
  } = useCombobox({
    items,
    onInputValueChange({inputValue, type}) {
      // The value also changes on selection, so filter only when the user types.
      if (type === useCombobox.stateChangeTypes.InputChange) {
        setItems(filterBooks(inputValue, virtualBooks))
      }
    },
    onIsOpenChange({isOpen}) {
      if (!isOpen) {
        setItems(virtualBooks)
      }
    },
    itemToString: bookToString,
  })
  const rowVirtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => listRef.current,
    estimateSize: () => 60,
    overscan: 2,
    // Keep the highlighted option rendered, so that aria-activedescendant
    // points to an element and Downshift can scroll it into view.
    rangeExtractor(range) {
      const indexes = defaultRangeExtractor(range)
      if (
        highlightedIndex >= 0 &&
        highlightedIndex < range.count &&
        !indexes.includes(highlightedIndex)
      ) {
        return [...indexes, highlightedIndex].sort((a, b) => a - b)
      }
      return indexes
    },
  })

  return (
    <div>
      <label {...getLabelProps()}>Favorite book</label>
      <div style={comboboxStyles}>
        <input placeholder="Choose a book" {...getInputProps()} />
        <button
          type="button"
          aria-label="toggle menu"
          {...getToggleButtonProps()}
        >
          <span aria-hidden="true">{isOpen ? '↑' : '↓'}</span>
        </button>
      </div>
      <ul
        hidden={!isOpen}
        {...getMenuProps({
          ref: listRef,
          style: menuStyles,
        })}
      >
        {isOpen && (
          <>
            <li
              aria-hidden="true"
              style={{height: rowVirtualizer.getTotalSize()}}
            />
            {rowVirtualizer.getVirtualItems().map((virtualRow) => (
              <li
                key={items[virtualRow.index].title}
                {...getItemProps({
                  'aria-posinset': virtualRow.index + 1,
                  'aria-setsize': items.length,
                  index: virtualRow.index,
                  item: items[virtualRow.index],
                  style: {
                    backgroundColor:
                      highlightedIndex === virtualRow.index
                        ? '#bde4ff'
                        : undefined,
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: virtualRow.size,
                    transform: `translateY(${virtualRow.start}px)`,
                  },
                })}
              >
                {items[virtualRow.index].title} —{' '}
                {items[virtualRow.index].author}
              </li>
            ))}
          </>
        )}
      </ul>
    </div>
  )
}

ReactDOM.render(<App />, document.getElementById('root'))
