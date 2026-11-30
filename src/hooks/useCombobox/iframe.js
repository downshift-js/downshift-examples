import React, {useState} from 'react'
import {render} from 'react-dom'
import {useCombobox} from 'downshift'
import Frame, {FrameContextConsumer} from 'react-frame-component'
import {menuStyles, comboboxStyles} from '../../shared'
import {books, bookToString, filterBooks} from '../books'

function DropdownCombobox({environment}) {
  const [inputItems, setInputItems] = useState(books)
  const {
    isOpen,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    getInputProps,
    highlightedIndex,
    getItemProps,
  } = useCombobox({
    items: inputItems,
    itemToString: bookToString,
    environment,
    onInputValueChange: ({inputValue}) => {
      setInputItems(filterBooks(inputValue))
    },
  })
  return (
    <div>
      <label {...getLabelProps()}>Choose your favorite book</label>
      <div style={comboboxStyles}>
        <input {...getInputProps()} />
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
          inputItems.map((item, index) => (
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

render(
  <Frame title="Book combobox" style={{height: 300}}>
    <FrameContextConsumer>
      {
        // Callback is invoked with iframe's window and document instances
        ({window}) => (
          // Render Children
          <DropdownCombobox environment={window} />
        )
      }
    </FrameContextConsumer>
  </Frame>,
  document.getElementById('root'),
)
