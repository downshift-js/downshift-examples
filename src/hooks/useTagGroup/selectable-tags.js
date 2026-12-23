import React from 'react'
import {render} from 'react-dom'
import {useTagGroup} from 'downshift'

import {tagGroupStyle, tagStyle, activeTagStyle} from '../../shared'

const genres = ['Fiction', 'Mystery', 'Romance', 'History', 'Poetry']

// The same blue as the focus outline, with white text for enough contrast.
const selectedTagStyle = {
  backgroundColor: '#1d4ed8',
  border: '1px solid #1d4ed8',
  color: 'white',
}

function TagGroup() {
  const [selectedGenres, setSelectedGenres] = React.useState([])
  const {getTagProps, getTagCellProps, getTagGroupProps, items, activeIndex} =
    useTagGroup({
      initialItems: genres,
      // These tags are only selected, never removed, so Delete and Backspace
      // keep the state as it is.
      stateReducer(state, {type, changes}) {
        switch (type) {
          case useTagGroup.stateChangeTypes.TagGroupKeyDownDelete:
          case useTagGroup.stateChangeTypes.TagGroupKeyDownBackspace:
            return state
          default:
            return changes
        }
      },
    })

  function toggleGenre(genre) {
    setSelectedGenres((selected) =>
      selected.includes(genre)
        ? selected.filter((item) => item !== genre)
        : [...selected, genre],
    )
  }

  return (
    <div>
      <div
        {...getTagGroupProps({
          'aria-label': 'Genres',
          'aria-multiselectable': true,
        })}
        style={tagGroupStyle}
      >
        {items.map((genre, index) => {
          const selected = selectedGenres.includes(genre)

          return (
            <span
              key={genre}
              {...getTagProps({
                index,
                'aria-selected': selected,
                onClick: () => {
                  toggleGenre(genre)
                },
                onKeyDown: (event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    toggleGenre(genre)
                  }
                },
              })}
              style={{
                ...tagStyle,
                ...(selected ? selectedTagStyle : {}),
                ...(activeIndex === index ? activeTagStyle : {}),
              }}
            >
              <span {...getTagCellProps()}>{genre}</span>
            </span>
          )
        })}
      </div>
      <p>
        Selected:{' '}
        {selectedGenres.length > 0 ? selectedGenres.join(', ') : 'none'}
      </p>
    </div>
  )
}

render(<TagGroup />, document.getElementById('root'))
