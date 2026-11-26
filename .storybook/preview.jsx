import '../src/labs/lab6/tokens/tokens.css';

/** @type { import('@storybook/react').Preview } */
const preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Тема дизайн-системи',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Світла тема' },
          { value: 'dark', title: 'Темна тема' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme || 'light';
      return (
        <div
          className="ds-root"
          data-ds-theme={theme}
          style={{
            padding: '24px',
            minHeight: '120px',
            backgroundColor: 'var(--ds-bg-canvas)',
            color: 'var(--ds-text-primary)',
          }}
        >
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;