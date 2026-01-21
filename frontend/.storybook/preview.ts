import type { Preview } from '@storybook/react';
import '../src/styles/global.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#0d0d0f' },
        { name: 'surface', value: '#151518' },
        { name: 'light', value: '#f5f5f7' },
      ],
    },
    layout: 'centered',
  },
};

export default preview;
