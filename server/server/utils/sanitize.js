// Remove HTML tags and trim text before saving user input.
export function cleanText(value) {
  if (typeof value !== 'string') return ''
  return value.replace(/<[^>]*>/g, '').trim()
}
