import * as React from 'react'
import {render} from 'react-dom'
import {useCombobox} from 'downshift'
import {
  Input,
  IconButton,
  FormLabel,
  List,
  ListItem,
  ListItemText,
} from '@material-ui/core'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'

import {useStyles, comboboxStyles} from './utils'
import {MaterialUITheme} from '../../../MaterialUITheme'
import {books, bookToString, filterBooks} from '../../books'

function DropdownCombobox() {
  const classes = useStyles()
  const [inputItems, setInputItems] = React.useState(books)
  const {
    isOpen,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    highlightedIndex,
    getItemProps,
    getInputProps,
  } = useCombobox({
    items: inputItems,
    itemToString: bookToString,
    onInputValueChange: ({inputValue, type}) => {
      // The value also changes on selection, so filter only when the user types.
      if (type === useCombobox.stateChangeTypes.InputChange) {
        setInputItems(filterBooks(inputValue))
      }
    },
    onIsOpenChange: ({isOpen}) => {
      if (!isOpen) {
        setInputItems(books)
      }
    },
  })
  return (
    <div>
      <FormLabel {...getLabelProps()}>Choose your favorite book</FormLabel>
      <div style={comboboxStyles}>
        <Input
          placeholder="Select a book"
          color="secondary"
          inputProps={getInputProps()}
        />
        <IconButton
          aria-label="toggle menu"
          color="secondary"
          className={classes.button}
          {...getToggleButtonProps()}
        >
          <ExpandMoreIcon className={classes.rightIcon} />
        </IconButton>
      </div>
      <List hidden={!isOpen} className={classes.root} {...getMenuProps()}>
        {isOpen &&
          inputItems.map((item, index) => {
            return (
              <ListItem
                key={item.id}
                className={
                  index === highlightedIndex ? classes.highlighted : undefined
                }
                {...getItemProps({
                  item,
                  index,
                })}
              >
                <ListItemText
                  primary={item.title}
                  secondary={item.author}
                  secondaryTypographyProps={{
                    color:
                      index === highlightedIndex ? 'inherit' : 'textSecondary',
                  }}
                />
              </ListItem>
            )
          })}
      </List>
    </div>
  )
}

render(
  <MaterialUITheme>
    <DropdownCombobox />
  </MaterialUITheme>,
  document.getElementById('root'),
)
