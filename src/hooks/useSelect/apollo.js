import React from 'react'
import {render} from 'react-dom'
import {
  ApolloProvider,
  ApolloClient,
  InMemoryCache,
  useQuery,
} from '@apollo/client'
import {useSelect} from 'downshift'
import {menuStyles, SEARCH_CHARACTERS, gqlUri} from '../../shared'

const client = new ApolloClient({
  uri: gqlUri,
  cache: new InMemoryCache(),
})

function ApolloUseSelectExample() {
  return (
    <ApolloProvider client={client}>
      <ApolloUseSelect />
    </ApolloProvider>
  )
}

function ApolloUseSelect() {
  const {loading, error, data} = useQuery(SEARCH_CHARACTERS)
  const items = (data?.characters?.results || []).filter(
    (item) => item?.id != null && item.name,
  )

  const itemToString = (item) => (item ? item.name : '')

  const {
    isOpen,
    selectedItem,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    highlightedIndex,
    getItemProps,
  } = useSelect({
    items,
    itemToString,
    itemToKey: (item) => (item ? item.id : null),
  })

  return (
    <div>
      <label {...getLabelProps()}>Characters</label>
      <button type="button" {...getToggleButtonProps()}>
        {selectedItem ? itemToString(selectedItem) : 'Select a character'}
      </button>
      <p role="status">{error ? error.message : loading ? 'Loading…' : ''}</p>
      <ul {...getMenuProps()} style={menuStyles} hidden={!isOpen}>
        {isOpen &&
          items.map((item, index) => (
            <li
              style={{
                backgroundColor: highlightedIndex === index ? 'gray' : 'white',
                fontWeight: selectedItem?.id === item.id ? 'bold' : 'normal',
              }}
              key={item.id}
              {...getItemProps({
                item,
                index,
              })}
            >
              {item.name}
            </li>
          ))}
      </ul>
    </div>
  )
}

render(<ApolloUseSelectExample />, document.getElementById('root'))
