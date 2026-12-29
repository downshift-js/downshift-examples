import React from 'react'
import ReactDOM from 'react-dom'
import {defaultRangeExtractor, useVirtual} from 'react-virtual'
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
    selectedItem,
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
  const rowVirtualizer = useVirtual({
    size: items.length,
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
      <div style={comboboxStyles}>
        <input {...getInputProps()} />
        <button
          type="button"
          aria-label="toggle menu"
          {...getToggleButtonProps()}
        >
          {isOpen ? '↑' : '↓'}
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
            <li aria-hidden="true" style={{height: rowVirtualizer.totalSize}} />
            {rowVirtualizer.virtualItems.map((virtualRow) => (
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
                        ? 'lightgray'
                        : 'inherit',
                    fontWeight:
                      selectedItem === items[virtualRow.index]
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
