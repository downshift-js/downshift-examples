import React, {useState} from 'react'
import {render} from 'react-dom'
import {
  ApolloProvider,
  ApolloClient,
  InMemoryCache,
  useQuery,
} from '@apollo/client'
import {SEARCH_CHARACTERS, gqlUri} from '../../../shared'
import {useCombobox} from 'downshift'
import {menuStyles, comboboxStyles} from './utils'

const client = new ApolloClient({
  uri: gqlUri,
  cache: new InMemoryCache(),
})

function ApolloUseComboboxExample() {
  return (
    <ApolloProvider client={client}>
      <ApolloUseCombobox />
    </ApolloProvider>
  )
}

function ApolloUseCombobox() {
  const {loading, error, data} = useQuery(SEARCH_CHARACTERS)
  const [query, setQuery] = useState('')
  const items = (data?.characters?.results || []).filter(
    (item) =>
      item?.id != null &&
      item.name &&
      item.name.toLowerCase().startsWith(query),
  )

  const itemToString = (item) => (item ? item.name : '')

  const {
    isOpen,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    highlightedIndex,
    getItemProps,
    getInputProps,
  } = useCombobox({
    items,
    itemToString,
    itemToKey: (item) => (item ? item.id : null),
    onInputValueChange: ({inputValue, type}) => {
      // The value also changes on selection, so filter only when the user types.
      if (type === useCombobox.stateChangeTypes.InputChange) {
        setQuery(inputValue.toLowerCase())
      }
    },
    onIsOpenChange: ({isOpen}) => {
      if (!isOpen) {
        setQuery('')
      }
    },
  })

  return (
    <div>
      <label {...getLabelProps()}>Search characters</label>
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
      <p role="status">{error ? error.message : loading ? 'Loading…' : ''}</p>
      <ul {...getMenuProps()} style={menuStyles} hidden={!isOpen}>
        {isOpen &&
          items.map((item, index) => (
            <li
              style={
                highlightedIndex === index ? {backgroundColor: '#bde4ff'} : {}
              }
              key={item.id}
              {...getItemProps({item, index})}
            >
              {itemToString(item)}
            </li>
          ))}
      </ul>
    </div>
  )
}

render(<ApolloUseComboboxExample />, document.getElementById('root'))
