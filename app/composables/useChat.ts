import type { ChatMessage, ChatStatus, Citation } from '~/types/chat'

interface MockResponse {
  text: string
  citations: Citation[]
}

const mockResponses: Record<string, MockResponse> = {
  default: {
    text: `I can help you with MDN Web Docs! Ask me about JavaScript, CSS, HTML, Web APIs, or any web development topic.

Here are some things you can try:

- **JavaScript**: \`Array.prototype.map()\`, closures, promises
- **CSS**: Grid layout, Flexbox, custom properties
- **HTML**: Semantic elements, forms, accessibility
- **Web APIs**: Fetch API, IntersectionObserver, Web Workers`,
    citations: []
  },
  map: {
    text: `## \`Array.prototype.map()\`

The \`map()\` method creates a new array populated with the results of calling a provided function on every element in the calling array. [1]

### Syntax

\`\`\`js
const newArray = array.map((element, index, array) => {
  // return transformed element
})
\`\`\`

### Parameters

- **\`callbackFn\`** — Function called for every element. It receives three arguments:
  - \`element\` — The current element being processed
  - \`index\` — The index of the current element
  - \`array\` — The array \`map()\` was called upon
- **\`thisArg\`** *(optional)* — Value to use as \`this\` when executing the callback [1]

### Return value

A **new array** with each element being the result of the callback function. The original array is not modified. [1]

### Example

\`\`\`js
const numbers = [1, 4, 9, 16]
const doubled = numbers.map(x => x * 2)

console.log(doubled) // [2, 8, 18, 32]
console.log(numbers) // [1, 4, 9, 16] — unchanged
\`\`\`

> **Note:** \`map()\` does not mutate the array on which it is called, but the callback function may do so. If you need to just iterate without creating a new array, use \`forEach()\` instead. [2]`,
    citations: [
      {
        id: '1',
        title: 'Array.prototype.map() — JavaScript | MDN',
        snippet: 'The map() method of Array instances creates a new array populated with the results of calling a provided function on every element in the calling array.',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map'
      },
      {
        id: '2',
        title: 'Array.prototype.forEach() — JavaScript | MDN',
        snippet: 'The forEach() method of Array instances executes a provided function once for each array element. Unlike map(), it always returns undefined and is not chainable.',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach'
      }
    ]
  },
  grid: {
    text: `## CSS Grid Layout

CSS Grid Layout is a two-dimensional layout system designed for organizing content in rows and columns. [1]

### Basic Usage

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  gap: 1rem;
}
\`\`\`

This creates a 3-column grid where each column takes an equal fraction of available space.

### Key Properties

| Property | Description |
|----------|-------------|
| \`grid-template-columns\` | Defines column track sizes |
| \`grid-template-rows\` | Defines row track sizes |
| \`gap\` | Sets gutter between rows and columns |
| \`grid-area\` | Shorthand for placing items |
| \`grid-auto-flow\` | Controls auto-placement algorithm |

### Placing Items

\`\`\`css
.item {
  grid-column: 1 / 3;  /* span from column line 1 to 3 */
  grid-row: 1 / 2;     /* occupy the first row */
}
\`\`\`

The \`fr\` unit distributes remaining space proportionally. You can mix units freely: \`grid-template-columns: 200px 1fr 2fr\` gives a fixed first column and a flexible layout for the rest. [1]

### When to Use Grid vs Flexbox

- Use **Grid** for two-dimensional layouts (rows AND columns) [1]
- Use **Flexbox** for one-dimensional layouts (row OR column) [2]
- They compose well together — a grid item can itself be a flex container`,
    citations: [
      {
        id: '1',
        title: 'CSS Grid Layout — CSS | MDN',
        snippet: 'CSS Grid Layout excels at dividing a page into major regions or defining the relationship in terms of size, position, and layer, between parts of a control built from HTML primitives.',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout'
      },
      {
        id: '2',
        title: 'CSS Flexible Box Layout — CSS | MDN',
        snippet: 'CSS Flexible Box Layout is a CSS module that defines a CSS box model optimized for user interface design, and the layout of items in one dimension.',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout'
      }
    ]
  },
  fetch: {
    text: `## Fetch API

The Fetch API provides a modern interface for making HTTP requests. It returns a \`Promise\` that resolves to a \`Response\` object. [1]

### Basic Usage

\`\`\`js
const response = await fetch('https://api.example.com/data')
const data = await response.json()
\`\`\`

### Handling Errors

\`\`\`js
try {
  const response = await fetch('/api/data')

  if (!response.ok) {
    throw new Error(\`HTTP error: \${response.status}\`)
  }

  const data = await response.json()
  console.log(data)
} catch (error) {
  console.error('Fetch failed:', error)
}
\`\`\`

> **Important:** \`fetch()\` only rejects on network failures. HTTP errors like 404 or 500 do **not** cause a rejection — you must check \`response.ok\` yourself. [1]

### POST with JSON

\`\`\`js
const response = await fetch('/api/submit', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Alice', role: 'dev' })
})
\`\`\`

The Fetch API replaces \`XMLHttpRequest\` and is supported in all modern browsers. For aborting requests, combine it with \`AbortController\`. [2]`,
    citations: [
      {
        id: '1',
        title: 'Fetch API — Web APIs | MDN',
        snippet: 'The Fetch API provides an interface for fetching resources across the network. It provides a more powerful and flexible feature set than XMLHttpRequest.',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API'
      },
      {
        id: '2',
        title: 'AbortController — Web APIs | MDN',
        snippet: 'The AbortController interface represents a controller object that allows you to abort one or more Web requests as and when desired.',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController'
      }
    ]
  }
}

function getMockResponse(query: string): MockResponse {
  const q = query.toLowerCase()
  if (q.includes('map') || q.includes('array'))
    return mockResponses.map
  if (q.includes('grid') || q.includes('css') || q.includes('layout') || q.includes('flex'))
    return mockResponses.grid
  if (q.includes('fetch') || q.includes('http') || q.includes('request') || q.includes('api'))
    return mockResponses.fetch
  return mockResponses.default
}

export function useChat() {
  const messages = ref<ChatMessage[]>([
    {
      id: 'initial-user',
      role: 'user',
      parts: [{ type: 'text', text: 'How does Array.prototype.map() work?' }]
    },
    {
      id: 'initial-assistant',
      role: 'assistant',
      parts: [{ type: 'text', text: mockResponses.map.text }],
      metadata: { citations: mockResponses.map.citations }
    }
  ])

  const status = ref<ChatStatus>('ready')
  const input = ref('')
  const retrievedSources = ref<Citation[]>([...mockResponses.map.citations])
  const documentContext = ref<string>('')

  let streamInterval: ReturnType<typeof setInterval> | null = null

  function stopStreaming() {
    if (streamInterval) {
      clearInterval(streamInterval)
      streamInterval = null
    }
    status.value = 'ready'
  }

  async function sendMessage() {
    const text = input.value.trim()
    if (!text || status.value !== 'ready') return

    input.value = ''

    messages.value.push({
      id: crypto.randomUUID(),
      role: 'user',
      parts: [{ type: 'text', text }]
    })

    status.value = 'submitted'

    // Simulate retrieval delay
    await new Promise(r => setTimeout(r, 600))

    const mock = getMockResponse(text)

    // Push retrieved sources for context panel
    retrievedSources.value = [...mock.citations]

    // Create assistant message with empty text
    const assistantMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      parts: [{ type: 'text', text: '' }],
      metadata: { citations: mock.citations }
    }
    messages.value.push(assistantMsg)

    status.value = 'streaming'

    // Stream word by word
    const fullText = mock.text
    let charIndex = 0
    const msgIndex = messages.value.length - 1

    return new Promise<void>((resolve) => {
      streamInterval = setInterval(() => {
        // Stream in chunks of ~3 characters for realistic speed
        const chunkSize = Math.floor(Math.random() * 4) + 2
        const nextIndex = Math.min(charIndex + chunkSize, fullText.length)

        messages.value[msgIndex] = {
          ...messages.value[msgIndex],
          parts: [{ type: 'text', text: fullText.slice(0, nextIndex) }]
        }

        charIndex = nextIndex

        if (charIndex >= fullText.length) {
          stopStreaming()
          resolve()
        }
      }, 15)
    })
  }

  function stop() {
    stopStreaming()
  }

  function reload() {
    const last = messages.value.at(-1)
    if (last?.role === 'assistant') {
      messages.value.pop()
    }
    const lastUser = messages.value.at(-1)
    if (lastUser?.role === 'user') {
      input.value = lastUser.parts[0]?.text || ''
      messages.value.pop()
      sendMessage()
    }
  }

  function addDocument(filename: string, content: string, pageCount: number) {
    const preview = content.slice(0, 500) + (content.length > 500 ? '...' : '')
    documentContext.value = content

    messages.value.push({
      id: crypto.randomUUID(),
      role: 'user',
      parts: [{
        type: 'document',
        filename,
        preview,
        fullText: content,
        pageCount
      }]
    })
  }

  function clearChat() {
    stopStreaming()
    messages.value = []
    retrievedSources.value = []
    documentContext.value = ''
    input.value = ''
    status.value = 'ready'
  }

  return {
    messages,
    status: computed(() => status.value),
    input,
    retrievedSources,
    documentContext: readonly(documentContext),
    sendMessage,
    stop,
    reload,
    addDocument,
    clearChat
  }
}
