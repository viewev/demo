import type { Decorator, Preview } from '@storybook/web-components';
import './carbon-theme.scss';

const THEMES = [
  { value: 'white', title: 'White' },
  { value: 'g10', title: 'Gray 10' },
  { value: 'g90', title: 'Gray 90' },
  { value: 'g100', title: 'Gray 100' },
];

// The toolbar (or Viewev, through the URL) sets the `theme` global; Carbon's tokens are keyed on
// the data-carbon-theme attribute of <html>, so the decorator copies one to the other.
const withCarbonTheme: Decorator = (story, context) => {
  document.documentElement.setAttribute('data-carbon-theme', String(context.globals['theme']));
  return story();
};

const preview: Preview = {
  parameters: {
    layout: 'centered',
  },
  initialGlobals: { theme: 'white' },
  globalTypes: {
    theme: {
      description: 'Carbon theme',
      toolbar: { title: 'Carbon theme', icon: 'paintbrush', items: THEMES, dynamicTitle: true },
    },
  },
  decorators: [withCarbonTheme],
};

export default preview;
