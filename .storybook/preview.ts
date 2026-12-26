import type { Preview } from '@storybook/react-vite'
import { MINIMAL_VIEWPORTS } from 'storybook/viewport'
// Global design tokens — without this, none of the CSS variables resolve inside stories
import '../src/styles/tokens.scss'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
      },
    },
    // Sizes in the toolbar's viewport menu: small/large mobile, tablet, desktop
    viewport: {
      options: MINIMAL_VIEWPORTS,
    },
    // Accessibility violations fail story tests (CLI and Storybook UI), not just warn in the panel
    a11y: {
      test: 'error',
    },
  },
  tags: ['autodocs'],
}

export default preview
