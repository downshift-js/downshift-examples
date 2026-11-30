export const virtualBooks = Array.from({length: 1000}, (_, index) => ({
  author: `Author ${index + 1}`,
  title: `Book Number ${index + 1}`,
}))
