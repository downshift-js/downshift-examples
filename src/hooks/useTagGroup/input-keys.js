import React from 'react'
import {render} from 'react-dom'
import {useTagGroup, useCombobox} from 'downshift'

import {
  tagGroupStyle,
  tagRemoveButtonStyle,
  tagStyle,
  activeTagStyle,
  comboboxStyles,
  menuStyles,
} from '../../shared'
import {books, bookToString, filterBooks} from '../books'

const initialItems = books.slice(0, 2)

// Act only when the caret is at the start of the input and no modifier key is
// held, so that Backspace and ArrowLeft still edit the text.
function isCaretAtStart(event) {
  const {selectionStart, selectionEnd} = event.currentTarget

  return (
    selectionStart === 0 &&
    selectionEnd === 0 &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey
  )
}

function TagGroup() {
  const [inputValue, setInputValue] = React.useState('')
  const tagRefs = React.useRef([])
  const inputRef = React.useRef(null)
  const {
    addItem,
    removeItem,
    setActiveIndex,
    getTagProps,
    getTagCellProps,
    getTagRemoveProps,
    getTagGroupProps,
    items,
    activeIndex,
  } = useTagGroup({initialItems})
  const itemsToAdd = filterBooks(inputValue).filter(
    (book) => !items.includes(book),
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
    itemToString: bookToString,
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
      if (type === useCombobox.stateChangeTypes.InputBlur) {
        return {
          ...changes,
          selectedItem: state.selectedItem,
          inputValue: state.inputValue,
        }
      }
      if (changes.selectedItem) {
        const hasMoreBooks = items.length + 1 < books.length
        return {
          ...changes,
          inputValue: '',
          isOpen: hasMoreBooks,
          highlightedIndex: hasMoreBooks ? 0 : -1,
        }
      }
      return changes
    },
  })
  return (
    <div>
      <label {...getLabelProps()}>Choose your favorite book</label>
      <div
        {...getTagGroupProps({
          'aria-label': 'Selected books',
          onKeyDown: (event) => {
            // ArrowRight on the last tag moves to the input, instead of
            // wrapping around to the first tag.
            if (
              event.key === 'ArrowRight' &&
              event.target === tagRefs.current[items.length - 1] &&
              !event.altKey &&
              !event.ctrlKey &&
              !event.metaKey &&
              !event.shiftKey
            ) {
              event.nativeEvent.preventDownshiftDefault = true
              event.preventDefault()
              inputRef.current.focus()
            }
          },
        })}
        style={tagGroupStyle}
      >
        {items.map((item, index) => (
          <span
            key={item.id}
            {...getTagProps({
              index,
              'aria-label': item.title,
              ref: (node) => {
                tagRefs.current[index] = node
              },
            })}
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
      <div style={comboboxStyles}>
        <input
          {...getInputProps({
            ref: inputRef,
            onKeyDown: (event) => {
              if (!isCaretAtStart(event) || items.length === 0) {
                return
              }

              const lastIndex = items.length - 1

              if (event.key === 'Backspace') {
                removeItem(lastIndex)
              } else if (event.key === 'ArrowLeft') {
                setActiveIndex(lastIndex)
                tagRefs.current[lastIndex].focus()
              }
            },
          })}
        />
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
