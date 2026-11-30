import React from 'react'
import {render} from 'react-dom'
import {
  InstantSearch,
  Highlight,
  connectAutoComplete,
} from 'react-instantsearch-dom'
import algoliasearch from 'algoliasearch/lite'
import {useCombobox} from 'downshift'

function RawAutoComplete({refine, hits}) {
  const {
    getLabelProps,
    getInputProps,
    getItemProps,
    getMenuProps,
    selectedItem,
    highlightedIndex,
    isOpen,
  } = useCombobox({
    items: hits,
    itemToString: (item) => (item ? item.name : ''),
    itemToKey: (item) => (item ? item.objectID : null),
    onInputValueChange: ({inputValue}) => refine(inputValue),
  })

  return (
    <div>
      <div>
        <label {...getLabelProps()}>Search actors</label>
        <input {...getInputProps()} />
        <div {...getMenuProps()} hidden={!isOpen}>
          {isOpen &&
            hits.map((item, index) => (
              <div
                key={item.objectID}
                {...getItemProps({
                  item,
                  index,
                  style: {
                    backgroundColor:
                      highlightedIndex === index ? 'gray' : 'white',
                    fontWeight:
                      selectedItem && selectedItem.objectID === item.objectID
                        ? 'bold'
                        : 'normal',
                  },
                })}
              >
                <Highlight attribute="name" hit={item} tagName="mark" />
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

const AutoCompleteWithData = connectAutoComplete(RawAutoComplete)

const searchClient = algoliasearch(
  'latency',
  '6be0576ff61c053d5f9a3225e2a90f76',
)

function Example() {
  return (
    <InstantSearch indexName="actors" searchClient={searchClient}>
      Algolia{' '}
      <a href="https://www.algolia.com/doc/guides/building-search-ui/what-is-instantsearch/react/">
        React InstantSearch
      </a>{' '}
      example
      <AutoCompleteWithData />
    </InstantSearch>
  )
}
render(<Example />, document.getElementById('root'))
