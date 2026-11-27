import React from 'react'
import {render} from 'react-dom'
import {useMultipleSelection} from 'downshift'

const fruits = ['Apple', 'Apricot', 'Banana']

export default function SelectedFruit() {
  const {
    selectedItems,
    setSelectedItems,
    getSelectedItemProps,
    getDropdownProps,
  } = useMultipleSelection({initialSelectedItems: fruits})

  return (
    <div>
      <ul aria-label="Selected fruit">
        {selectedItems.map((fruit, index) => (
          <li key={fruit} {...getSelectedItemProps({index})}>
            {fruit}
          </li>
        ))}
      </ul>
      <button
        type="button"
        {...getDropdownProps({onClick: () => setSelectedItems(fruits)})}
      >
        Select all fruit
      </button>
    </div>
  )
}

render(<SelectedFruit />, document.getElementById('root'))
