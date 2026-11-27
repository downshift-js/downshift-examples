import React from 'react'
import {render} from 'react-dom'
import {useSelect} from 'downshift'

const items = ['Apple', 'Apricot', 'Banana']

export default function FruitSelect() {
  const select = useSelect({items})

  return (
    <div>
      <label {...select.getLabelProps()}>Choose a fruit</label>
      <button type="button" {...select.getToggleButtonProps()}>
        {select.selectedItem || 'Select a fruit'}
      </button>
      <ul {...select.getMenuProps()} hidden={!select.isOpen}>
        {items.map((item, index) => (
          <li
            key={item}
            {...select.getItemProps({item, index})}
            style={{
              fontWeight: select.highlightedIndex === index ? 'bold' : 'normal',
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

render(<FruitSelect />, document.getElementById('root'))
