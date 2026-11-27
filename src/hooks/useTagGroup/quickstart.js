import React from 'react'
import {render} from 'react-dom'
import {useTagGroup} from 'downshift'

const fruits = ['Apple', 'Apricot', 'Banana']

export default function FruitTags() {
  const {items, getTagGroupProps, getTagProps, getTagRemoveProps} = useTagGroup(
    {initialItems: fruits},
  )

  return (
    <div {...getTagGroupProps({'aria-label': 'Selected fruit'})}>
      {items.map((fruit, index) => (
        <span key={fruit} {...getTagProps({index, 'aria-label': fruit})}>
          {fruit}
          <button
            type="button"
            {...getTagRemoveProps({index, 'aria-label': 'Remove'})}
          >
            ×
          </button>
        </span>
      ))}
    </div>
  )
}

render(<FruitTags />, document.getElementById('root'))
