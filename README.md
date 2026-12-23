# Downshift examples

Runnable React examples for [Downshift 9.5.0](https://github.com/downshift-js/downshift/releases/tag/v9.5.0). Start with the hook that matches the interaction you want.

| I want to…                                                         | Start here                                                              | Guide                                                                 |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Type to filter suggestions                                         | [Search books with `useCombobox`](src/hooks/useCombobox/basic-usage.js) | [Combobox](https://downshift-js.com/use-combobox)                     |
| Pick from a list using a button                                    | [Choose a book with `useSelect`](src/hooks/useSelect/basic-usage.js)    | [Select](https://downshift-js.com/use-select)                         |
| Navigate and remove tags with the keyboard                         | [Manage tags with `useTagGroup`](src/hooks/useTagGroup/basic-usage.js)  | [Tag group](https://downshift-js.com/use-tag-group)                   |
| Maintain a widget using the deprecated `useMultipleSelection` hook | [Select multiple books](src/hooks/useMultipleSelection/select.js)       | [Multiple selection](https://downshift-js.com/use-multiple-selection) |

## Run an example

Use Node.js 24. From the repository root, run:

```sh
npm install
npm start
```

Open [localhost:3000](http://localhost:3000) and choose an example. Each demo has its own URL, such as [the async book search](http://localhost:3000/?example=useCombobox/async-search). You can also [open the repository in CodeSandbox](https://codesandbox.io/p/sandbox/github/downshift-js/downshift-examples). Run `npm run build` to compile the catalog and its demos.

## Recipes

| Task                                      | Example                                                                                                                                               | Try it                                                                                                                                                                                                                                                                        |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Work with object items                    | [Combobox](src/hooks/useCombobox/basic-usage.js) · [Select](src/hooks/useSelect/basic-usage.js)                                                       | Search by author in the combobox or type the first letters of a title on the select. Both display the selected book's title.                                                                                                                                                  |
| Handle overlapping async searches         | [Query-keyed cache](src/hooks/useCombobox/async-search.js)                                                                                            | Type `p` and quickly add `r`. The fast response shows _Pride and Prejudice_. Once the slower search finishes, Backspace shows both cached books. Try `xyz` for an empty result.                                                                                               |
| Skip disabled options                     | [Books on loan](src/hooks/useSelect/disabled-options.js)                                                                                              | Press Arrow Down twice. The highlight skips _War and Peace_. Clicking the unavailable book also leaves the selection alone.                                                                                                                                                   |
| Preserve selection on outside dismissal   | [Select in a popover](src/hooks/useSelect/outside-dismissal.js)                                                                                       | Open **Book filter**, focus the select and press Arrow Down. Click outside to keep the previous selection. Repeat with Tab to accept the highlight. See the [combobox reducer](https://downshift-js.com/use-combobox#outside-dismissal) for a parent that unmounts its input. |
| Keep native Home and End in the input     | [Native Home and End](src/hooks/useCombobox/native-home-end.js)                                                                                       | Type `war` and press Arrow Down to highlight _War and Peace_. Press Shift+Home: the browser selects `war` and the highlight clears.                                                                                                                                           |
| Toggle several options in one listbox     | [Combobox](src/hooks/useCombobox/basic-multiple-selection.js) · [Select](src/hooks/useSelect/basic-multiple-selection.js)                             | Select an option twice. Its checkmark and `aria-selected` toggle together.                                                                                                                                                                                                    |
| Add and remove selected tags              | [Combobox with tags](src/hooks/useCombobox/tag-group-multiple-selection.js) · [Select with tags](src/hooks/useSelect/tag-group-multiple-selection.js) | Add an item, focus its tag, then press Delete to remove it.                                                                                                                                                                                                                   |
| Attach props to a component-library input | [Material UI combobox](src/hooks/useCombobox/material-ui/index.js)                                                                                    | Inspect the native input for the combobox role and its link to the listbox.                                                                                                                                                                                                   |
| Navigate a virtualized list               | [Combobox](src/hooks/useCombobox/react-virtual.js) · [Select](src/hooks/useSelect/react-virtual.js)                                                   | Open the menu and hold Arrow Down to scroll through the options.                                                                                                                                                                                                              |

The async book search uses a simulated request and runs offline. Its `Map` stores results under the trimmed, lowercased query, including empty results. `itemToKey` compares books by ID across responses and `itemToString` supplies the text shown after selection. The Apollo and Algolia integrations use external services.

In v9, custom live-region announcements for `useCombobox`, `useSelect` and `useMultipleSelection` are opt-in through `getA11yStatusMessage`. For older apps using the render-prop component, see the [Downshift examples](src/downshift) and [component guide](https://downshift-js.com/downshift).
