import React from 'react'
import useMediaQuery from '@material-ui/core/useMediaQuery'
import pink from '@material-ui/core/colors/pink'
import {
  createMuiTheme,
  makeStyles,
  ThemeProvider,
} from '@material-ui/core/styles'

const usePageStyles = makeStyles({
  '@global': {html: {colorScheme: 'light dark'}},
})

export function MaterialUITheme({children}) {
  usePageStyles()
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')
  const theme = React.useMemo(
    () =>
      createMuiTheme({
        palette: {
          type: prefersDark ? 'dark' : 'light',
          secondary: {main: prefersDark ? pink[200] : pink[700]},
        },
        overrides: {
          MuiInputBase: {input: {'&::placeholder': {opacity: 0.7}}},
        },
      }),
    [prefersDark],
  )

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}
