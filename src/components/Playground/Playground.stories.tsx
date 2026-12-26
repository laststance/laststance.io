import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Playground } from './Playground'

const meta: Meta<typeof Playground> = {
  title: 'components/Playground',
  component: Playground,
  parameters: {
    docs: {
      description: {
        component:
          'Editable code with a live result, for MDX articles. Wrap normal code blocks in it.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof Playground>

/** One `jsx` block runs as a React app. */
export const ReactApp: Story = {
  args: {
    title: 'A counter',
    children: (
      <pre className="language-jsx">
        <code className="language-jsx">{`import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>
}`}</code>
      </pre>
    ),
  },
}
