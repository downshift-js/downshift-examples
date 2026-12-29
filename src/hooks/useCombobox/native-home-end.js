import React from 'react'
import {render} from 'react-dom'
import {useCombobox} from 'downshift'
import {menuStyles} from '../../shared'

const books = ['To Kill a Mockingbird', 'War and Peace', 'The Idiot']

function BookCombobox() {
  const [items, setItems] = React.useState(books)
  const {
    isOpen,
    highlightedIndex,
    getLabelProps,
    getInputProps,
    getMenuProps,
    getItemProps,
    setHighlightedIndex,
  } = useCombobox({
    items,
    onInputValueChange({inputValue, type}) {
      // The value also changes on selection, so filter only when the user types.
      if (type === useCombobox.stateChangeTypes.InputChange) {
        const query = inputValue.toLowerCase()
        setItems(books.filter((book) => book.toLowerCase().includes(query)))
      }
    },
    onIsOpenChange({isOpen}) {
      if (!isOpen) {
        setItems(books)
      }
    },
  })

  return (
    <div>
      <label {...getLabelProps()}>Search books</label>
      <input
        {...getInputProps({
          onKeyDown(event) {
            if (event.key === 'Home' || event.key === 'End') {
              // Let the browser handle the key, so Shift+Home selects text.
              event.nativeEvent.preventDownshiftDefault = true
              // The user is editing text again, so clear the highlight.
              setHighlightedIndex(-1)
            }
          },
        })}
      />
      <ul {...getMenuProps()} style={menuStyles} hidden={!isOpen}>
        {isOpen &&
          items.map((item, index) => (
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

render(<BookCombobox />, document.getElementById('root'))
