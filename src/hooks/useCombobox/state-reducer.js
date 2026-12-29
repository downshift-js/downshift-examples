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
  } = useCombobox({
    items,
    stateReducer(state, {type, changes}) {
      if (
        state.isOpen &&
        type === useCombobox.stateChangeTypes.InputKeyDownEscape
      ) {
        return {...changes, inputValue: state.selectedItem || ''}
      }
      return changes
    },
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
      <input {...getInputProps()} />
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
