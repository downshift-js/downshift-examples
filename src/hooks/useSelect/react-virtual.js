import React from 'react'
import ReactDOM from 'react-dom'
import {defaultRangeExtractor, useVirtualizer} from '@tanstack/react-virtual'
import {useSelect} from 'downshift'
import {menuStyles} from '../../shared'
import {bookToString} from '../books'
import {virtualBooks} from '../virtualBooks'

export default function App() {
  const listRef = React.useRef()

  const {
    getItemProps,
    getLabelProps,
    getMenuProps,
    highlightedIndex,
    selectedItem,
    getToggleButtonProps,
    isOpen,
  } = useSelect({
    items: virtualBooks,
    itemToString: bookToString,
  })
  const rowVirtualizer = useVirtualizer({
    count: virtualBooks.length,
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
      <button type="button" {...getToggleButtonProps()}>
        {selectedItem ? selectedItem.title : 'Choose a book'}
      </button>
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
                key={virtualBooks[virtualRow.index].title}
                {...getItemProps({
                  'aria-posinset': virtualRow.index + 1,
                  'aria-setsize': virtualBooks.length,
                  index: virtualRow.index,
                  item: virtualBooks[virtualRow.index],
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
                {virtualBooks[virtualRow.index].title} —{' '}
                {virtualBooks[virtualRow.index].author}
              </li>
            ))}
          </>
        )}
      </ul>
    </div>
  )
}

ReactDOM.render(<App />, document.getElementById('root'))
