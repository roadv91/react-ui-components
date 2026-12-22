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
    // Accessibility violations fail story tests (CLI and Storybook UI), not just warn in the panel
    a11y: {
      test: 'error',
    },
  },
  tags: ['autodocs'],
}

export default preview
