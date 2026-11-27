import {unmountComponentAtNode} from 'react-dom'
import {act, Simulate} from 'react-dom/test-utils'

test.each([
  [
    'useSelect',
    () => require('./hooks/useSelect/tag-group-multiple-selection'),
  ],
  [
    'useCombobox',
    () => require('./hooks/useCombobox/tag-group-multiple-selection'),
  ],
])(
  '%s lets focus move to a tag without selecting another option',
  (_, mount) => {
    const root = document.createElement('div')
    root.id = 'root'
    document.body.appendChild(root)
    try {
      act(() => {
        mount()
      })
      const combobox = root.querySelector('[role="combobox"]')
      const tags = root.querySelector('[aria-label="Selected elements"]')
      const tagCount = () => tags.querySelectorAll('[role="option"]').length
      const initialCount = tagCount()

      act(() => {
        combobox.focus()
      })
      act(() => {
        Simulate.keyDown(combobox, {key: 'ArrowDown'})
      })
      act(() => {
        Simulate.keyDown(combobox, {key: 'Enter'})
      })
      expect(tagCount()).toBe(initialCount + 1)

      const addedTag = tags.lastElementChild
      act(() => {
        addedTag.focus()
        addedTag.click()
      })
      expect(tagCount()).toBe(initialCount + 1)
      act(() => {
        Simulate.keyDown(addedTag, {key: 'Delete'})
      })
      expect(tagCount()).toBe(initialCount)
      expect(tags.contains(addedTag)).toBe(false)
    } finally {
      act(() => {
        unmountComponentAtNode(root)
      })
      root.remove()
    }
  },
)
