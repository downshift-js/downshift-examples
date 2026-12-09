import React from 'react'
import {render} from 'react-dom'
import {useSelect} from 'downshift'

import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import {
  Button,
  FormLabel,
  List,
  ListItem,
  ListItemText,
} from '@material-ui/core'

import {useStyles} from './utils'
import {MaterialUITheme} from '../../../MaterialUITheme'
import {books, bookToString} from '../../books'

function DropdownSelect() {
  const classes = useStyles()
  const {
    isOpen,
    selectedItem,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    highlightedIndex,
    getItemProps,
  } = useSelect({
    items: books,
    itemToString: bookToString,
  })
  return (
    <div>
      <FormLabel {...getLabelProps()}>Choose your favorite book</FormLabel>
      <Button
        type="button"
        variant="contained"
        color="secondary"
        className={classes.button}
        {...getToggleButtonProps()}
      >
        {selectedItem ? bookToString(selectedItem) : 'Select a book'}
        <ExpandMoreIcon className={classes.rightIcon} />
      </Button>
      <List hidden={!isOpen} className={classes.root} {...getMenuProps()}>
        {isOpen &&
          books.map((item, index) => {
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
    <DropdownSelect />
  </MaterialUITheme>,
  document.getElementById('root'),
)
