import React from 'react'
import {render} from 'react-dom'
import {useCombobox} from 'downshift'

const fruits = ['Apple', 'Apricot', 'Banana']

export default function FruitCombobox() {
  const [items, setItems] = React.useState(fruits)
  const combobox = useCombobox({
    items,
    onInputValueChange({inputValue}) {
      const query = inputValue.toLowerCase()
      setItems(fruits.filter((fruit) => fruit.toLowerCase().startsWith(query)))
    },
  })

  return (
    <div>
      <label {...combobox.getLabelProps()}>Search fruit</label>
      <input {...combobox.getInputProps()} />
      <ul {...combobox.getMenuProps()} hidden={!combobox.isOpen}>
        {items.map((item, index) => (
          <li
            key={item}
            {...combobox.getItemProps({item, index})}
            style={{
              fontWeight:
                combobox.highlightedIndex === index ? 'bold' : 'normal',
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

render(<FruitCombobox />, document.getElementById('root'))
