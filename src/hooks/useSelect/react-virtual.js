import React from 'react'
import ReactDOM from 'react-dom'
import {defaultRangeExtractor, useVirtual} from 'react-virtual'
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
  const rowVirtualizer = useVirtual({
    size: virtualBooks.length,
    parentRef: listRef,
    estimateSize: React.useCallback(() => 60, []),
    overscan: 2,
    rangeExtractor(range) {
      const indexes = defaultRangeExtractor(range)
      if (
        highlightedIndex >= 0 &&
        highlightedIndex < range.size &&
        !indexes.includes(highlightedIndex)
      ) {
        return [...indexes, highlightedIndex].sort((a, b) => a - b)
      }
      return indexes
    },
  })

  return (
    <div>
      <label {...getLabelProps()}>Choose your favorite book</label>
      <button type="button" {...getToggleButtonProps()}>
        {selectedItem ? selectedItem.title : 'Select a book'}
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
            <li aria-hidden="true" style={{height: rowVirtualizer.totalSize}} />
            {rowVirtualizer.virtualItems.map((virtualRow) => (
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
                        ? 'lightgray'
                        : 'inherit',
                    fontWeight:
                      selectedItem === virtualBooks[virtualRow.index]
                        ? 'bold'
                        : 'normal',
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
