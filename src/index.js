import React from 'react'
import {render} from 'react-dom'

const guides = [
  {
    hook: 'useCombobox',
    guide: 'use-combobox',
    examples: [
      ['basic-usage', 'Search books by title or author'],
      ['async-search', 'Cache async search results by query'],
      ['basic-multiple-selection', 'Toggle multiple options'],
      ['tag-group-multiple-selection', 'Add and remove tags'],
      ['controlling-state', 'Control the selection'],
      ['state-reducer', 'Cancel an edit with Escape'],
      ['native-home-end', 'Keep native Home and End'],
      ['action-props', 'Call hook actions'],
      ['react-virtual', 'Virtualize the list'],
      ['iframe', 'Render inside an iframe'],
      ['material-ui', 'Use a Material UI input'],
      ['algolia-instantsearch', 'Search with Algolia'],
      ['apollo-useCombobox', 'Load items with Apollo'],
    ],
  },
  {
    hook: 'useSelect',
    guide: 'use-select',
    examples: [
      ['basic-usage', 'Select a book by title'],
      ['disabled-options', 'Skip unavailable options'],
      ['outside-dismissal', 'Handle outside dismissal in a popover'],
      ['basic-multiple-selection', 'Toggle multiple options'],
      ['tag-group-multiple-selection', 'Add and remove tags'],
      ['controlling-state', 'Control the selection'],
      ['state-reducer', 'Type to select with the menu closed'],
      ['action-props', 'Call hook actions'],
      ['react-virtual', 'Virtualize the list'],
      ['iframe', 'Render inside an iframe'],
      ['material-ui', 'Use Material UI components'],
      ['apollo', 'Load items with Apollo'],
    ],
  },
  {
    hook: 'useTagGroup',
    guide: 'use-tag-group',
    examples: [['basic-usage', 'Remove and restore books']],
  },
  {
    hook: 'useMultipleSelection',
    guide: 'use-multiple-selection',
    deprecated: true,
    examples: [
      ['select', 'Combine with useSelect'],
      ['combobox', 'Combine with useCombobox'],
      [
        'create-items',
        'Create items that are not in the list',
        () => import('./downshift/ordered-examples/05-multi-create'),
      ],
    ],
  },
  {
    hook: 'Downshift',
    guide: 'downshift',
    examples: [
      [
        'with-get-root-props',
        'Autocomplete with getRootProps',
        () => import('./downshift/ordered-examples/00-get-root-props-example'),
      ],
      [
        'without-get-root-props',
        'Autocomplete without getRootProps',
        () => import('./downshift/ordered-examples/01-basic-autocomplete'),
      ],
      [
        'complete-autocomplete',
        'Filter objects with a styled autocomplete',
        () => import('./downshift/ordered-examples/02-complete-autocomplete'),
      ],
      [
        'typeahead',
        'Accept any typed value',
        () => import('./downshift/ordered-examples/03-typeahead'),
      ],
      [
        'multi-select',
        'Select multiple items',
        () => import('./downshift/ordered-examples/04-multi-select'),
      ],
      [
        'using-actions',
        'Open the menu on focus',
        () => import('./downshift/other-examples/using-actions'),
      ],
      [
        'prevent-reset-on-blur',
        'Keep the typed value on blur',
        () => import('./downshift/other-examples/prevent-reset-on-blur'),
      ],
      [
        'select-by-key',
        'Custom dropdown with key selection',
        () => import('./downshift/other-examples/dropdown-select-by-key'),
      ],
      [
        'hoc',
        'Higher-order and compound components',
        () => import('./downshift/other-examples/hoc'),
      ],
      [
        'gmail',
        'Gmail-style recipient input',
        () => import('./downshift/other-examples/gmail'),
      ],
      [
        'react-window',
        'Virtualize with react-window',
        () => import('./downshift/other-examples/react-window'),
      ],
      [
        'react-tiny-virtual-list',
        'Virtualize with react-tiny-virtual-list',
        () => import('./downshift/other-examples/react-tiny-virtual-list'),
      ],
      [
        'axios',
        'Search GitHub repositories with axios',
        () => import('./downshift/other-examples/axios'),
      ],
      [
        'apollo',
        'Load items with Apollo',
        () => import('./downshift/other-examples/apollo'),
      ],
    ],
  },
]

function Catalog() {
  return (
    <main>
      <h1>Downshift examples</h1>
      {guides.map(({hook, guide, examples, deprecated}) => (
        <section key={hook}>
          <h2>
            {hook}
            {deprecated && ' (deprecated)'}
          </h2>
          <a href={`https://downshift-js.com/${guide}`}>{hook} guide</a>
          <ul>
            {examples.map(([slug, title]) => (
              <li key={slug}>
                <a href={`?example=${hook}/${slug}`}>{title}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        <a href="https://github.com/downshift-js/downshift-examples/tree/master/src/downshift">
          Browse the render-prop examples
        </a>
        {' · '}
        <a href="https://codesandbox.io/p/sandbox/github/downshift-js/downshift-examples">
          Open in CodeSandbox
        </a>
      </p>
    </main>
  )
}

const example = new URLSearchParams(window.location.search).get('example')
const [hook, slug] = (example || '').split('/')
const group = guides.find((group) => group.hook === hook)
const entry =
  group && group.examples.find(([name]) => example === `${hook}/${name}`)
const root = document.getElementById('root')

if (entry) {
  const [, title, load = () => import(`./hooks/${hook}/${slug}`)] = entry
  document.title = `${title} · Downshift examples`
  render(
    <nav aria-label="Example navigation">
      <a href={window.location.pathname}>All examples</a>
      {' · '}
      <a href={`https://downshift-js.com/${group.guide}`}>{group.hook} guide</a>
    </nav>,
    document.getElementById('navigation'),
  )
  load().catch(() => {
    render(
      <p role="alert">Could not load this example. Refresh to try again.</p>,
      root,
    )
  })
} else {
  render(<Catalog />, root)
}
