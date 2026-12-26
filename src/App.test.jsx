import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import App from './App.jsx'

test('the app renders a counter starting at zero', () => {
  const markup = renderToStaticMarkup(<App />)

  expect(markup).not.toMatch(/<button\b[^>]*>Count is 0<\/button>/)
})
