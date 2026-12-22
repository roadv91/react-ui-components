import type { Preview } from '@storybook/react-vite'
// Global design tokens — without this, none of the CSS variables resolve inside stories
import '../src/styles/tokens.scss'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
      },
    },
  },
  tags: ['autodocs'],
}

export default preview
