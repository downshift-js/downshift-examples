import React from 'react'
import {render} from 'react-dom'
import Downshift from 'downshift'

const items = [
  {value: 'apple'},
  {value: 'pear'},
  {value: 'orange'},
  {value: 'grape'},
  {value: 'banana'},
]

// Tabbing away blurs the input, while clicking or touching outside of
// Downshift resets it through mouseUp and touchEnd.
const leaveTypes = [
  Downshift.stateChangeTypes.blurInput,
  Downshift.stateChangeTypes.mouseUp,
  Downshift.stateChangeTypes.touchEnd,
]

function preventResetOnBlur(state, changes) {
  if (leaveTypes.includes(changes.type)) {
    // Close the menu, but keep what the user typed.
    return {...changes, inputValue: state.inputValue}
  }
  return changes
}

const PreventResetOnBlur = () => (
  <Downshift
    onChange={(selection) => {
      if (selection) {
        alert(`You selected ${selection.value}`)
      } else {
        alert('selection cleared')
      }
    }}
    stateReducer={preventResetOnBlur}
    itemToString={(item) => (item ? item.value : '')}
  >
    {({
      getInputProps,
      getItemProps,
      getLabelProps,
      getMenuProps,
      isOpen,
      inputValue,
      highlightedIndex,
      selectedItem,
    }) => (
      <div>
        <label {...getLabelProps()}>Enter a fruit</label>
        <input {...getInputProps()} />
        <ul {...getMenuProps()}>
          {isOpen
            ? items
                .filter(
                  (item) => !inputValue || item.value.includes(inputValue),
                )
                .map((item, index) => (
                  <li
                    {...getItemProps({
                      key: item.value,
                      index,
                      item,
                      style: {
                        backgroundColor:
                          highlightedIndex === index ? 'lightgray' : null,
                        fontWeight: selectedItem === item ? 'bold' : 'normal',
                      },
                    })}
                  >
                    {item.value}
                  </li>
                ))
            : null}
        </ul>
      </div>
    )}
  </Downshift>
)

render(<PreventResetOnBlur />, document.getElementById('root'))
