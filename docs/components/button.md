# ExampleButton Component

A reusable button component with multiple variants, sizes, and states.

## Overview

The `ExampleButton` component provides a flexible and accessible button implementation with support for:
- Multiple visual variants
- Different sizes
- Loading and disabled states
- Icon support
- Custom styling
- Accessibility features

## Import

```javascript
import { ExampleButton } from 'demo-abc/components';
// or
import ExampleButton from 'demo-abc/components/ExampleButton';
```

## Basic Usage

```jsx
import React from 'react';
import { ExampleButton } from 'demo-abc/components';

function MyComponent() {
  return (
    <ExampleButton onClick={() => console.log('Clicked!')}>
      Click me
    </ExampleButton>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | - | Button content |
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'success' \| 'warning' \| 'info' \| 'default'` | `'default'` | Button style variant |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Button size |
| `disabled` | `boolean` | `false` | Disable button interaction |
| `loading` | `boolean` | `false` | Show loading state |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type |
| `onClick` | `function` | - | Click handler function |
| `onFocus` | `function` | - | Focus handler function |
| `onBlur` | `function` | - | Blur handler function |
| `className` | `string` | - | Additional CSS classes |
| `style` | `object` | - | Inline styles |
| `id` | `string` | - | Button ID |
| `ariaLabel` | `string` | - | Accessibility label |
| `ariaDescribedBy` | `string` | - | ID of element describing the button |
| `dataTestId` | `string` | - | Test ID for testing |

## Variants

### Primary

```jsx
<ExampleButton variant="primary">
  Primary Button
</ExampleButton>
```

### Secondary

```jsx
<ExampleButton variant="secondary">
  Secondary Button
</ExampleButton>
```

### Danger

```jsx
<ExampleButton variant="danger">
  Danger Button
</ExampleButton>
```

### Success

```jsx
<ExampleButton variant="success">
  Success Button
</ExampleButton>
```

### Warning

```jsx
<ExampleButton variant="warning">
  Warning Button
</ExampleButton>
```

### Info

```jsx
<ExampleButton variant="info">
  Info Button
</ExampleButton>
```

### Default

```jsx
<ExampleButton variant="default">
  Default Button
</ExampleButton>
```

## Sizes

### Small

```jsx
<ExampleButton size="small">
  Small Button
</ExampleButton>
```

### Medium

```jsx
<ExampleButton size="medium">
  Medium Button
</ExampleButton>
```

### Large

```jsx
<ExampleButton size="large">
  Large Button
</ExampleButton>
```

## States

### Disabled

```jsx
<ExampleButton disabled>
  Disabled Button
</ExampleButton>
```

### Loading

```jsx
<ExampleButton loading>
  Loading Button
</ExampleButton>
```

### Loading with Custom Text

```jsx
<ExampleButton loading>
  {loading ? 'Saving...' : 'Save'}
</ExampleButton>
```

## Button Types

### Submit Button

```jsx
<ExampleButton type="submit" variant="primary">
  Submit Form
</ExampleButton>
```

### Reset Button

```jsx
<ExampleButton type="reset" variant="secondary">
  Reset Form
</ExampleButton>
```

## With Icons

```jsx
import { ExampleButton } from 'demo-abc/components';
import { SaveIcon, DeleteIcon } from 'demo-abc/icons';

function ButtonsWithIcons() {
  return (
    <div>
      <ExampleButton variant="primary">
        <SaveIcon />
        Save
      </ExampleButton>
      
      <ExampleButton variant="danger">
        <DeleteIcon />
        Delete
      </ExampleButton>
    </div>
  );
}
```

## Event Handling

```jsx
function EventHandlingExample() {
  const handleClick = (event) => {
    console.log('Button clicked:', event);
  };

  const handleFocus = (event) => {
    console.log('Button focused:', event);
  };

  const handleBlur = (event) => {
    console.log('Button blurred:', event);
  };

  return (
    <ExampleButton
      onClick={handleClick}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      Interactive Button
    </ExampleButton>
  );
}
```

## Accessibility

### Basic Accessibility

```jsx
<ExampleButton
  ariaLabel="Save the current document"
  ariaDescribedBy="save-help-text"
>
  Save
</ExampleButton>
<p id="save-help-text">
  Click to save your changes
</p>
```

### Keyboard Navigation

The button automatically supports keyboard navigation:
- **Tab**: Focus the button
- **Enter/Space**: Activate the button
- **Escape**: Remove focus (if applicable)

### Screen Reader Support

```jsx
<ExampleButton
  ariaLabel="Delete item"
  ariaDescribedBy="delete-warning"
>
  <DeleteIcon aria-hidden="true" />
  Delete
</ExampleButton>
<p id="delete-warning">
  This action cannot be undone
</p>
```

## Custom Styling

### CSS Classes

The component uses the following CSS class structure:

```css
.example-button {
  /* Base button styles */
}

.example-button--primary {
  /* Primary variant styles */
}

.example-button--large {
  /* Large size styles */
}

.example-button--disabled {
  /* Disabled state styles */
}

.example-button--loading {
  /* Loading state styles */
}
```

### Custom CSS

```jsx
<ExampleButton
  className="my-custom-button"
  style={{
    backgroundColor: '#ff6b6b',
    color: 'white',
    borderRadius: '20px'
  }}
>
  Custom Styled Button
</ExampleButton>
```

### CSS-in-JS

```jsx
import styled from 'styled-components';

const StyledButton = styled(ExampleButton)`
  background: linear-gradient(45deg, #fe6b8b 30%, #ff8e53 90%);
  border: 0;
  border-radius: 3px;
  box-shadow: 0 3px 5px 2px rgba(255, 105, 135, 0.3);
  color: white;
  height: 48px;
  padding: 0 30px;
`;

function StyledExample() {
  return (
    <StyledButton variant="primary">
      Styled Button
    </StyledButton>
  );
}
```

## Form Integration

### Form Submission

```jsx
function FormExample() {
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Form submitted');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Enter text" />
      <ExampleButton type="submit" variant="primary">
        Submit
      </ExampleButton>
    </form>
  );
}
```

### Form Reset

```jsx
function FormWithReset() {
  const [value, setValue] = useState('');

  return (
    <form>
      <input 
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter text"
      />
      <ExampleButton type="reset" variant="secondary">
        Reset
      </ExampleButton>
    </form>
  );
}
```

## Advanced Usage

### Conditional Rendering

```jsx
function ConditionalButton({ isLoggedIn, onLogin, onLogout }) {
  return (
    <ExampleButton
      variant={isLoggedIn ? 'danger' : 'primary'}
      onClick={isLoggedIn ? onLogout : onLogin}
    >
      {isLoggedIn ? 'Logout' : 'Login'}
    </ExampleButton>
  );
}
```

### Loading State Management

```jsx
function LoadingButtonExample() {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      await fetch('/api/data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ExampleButton
      loading={loading}
      onClick={handleClick}
      disabled={loading}
    >
      {loading ? 'Loading...' : 'Load Data'}
    </ExampleButton>
  );
}
```

### Button Group

```jsx
function ButtonGroup() {
  return (
    <div className="button-group">
      <ExampleButton variant="primary">First</ExampleButton>
      <ExampleButton variant="secondary">Second</ExampleButton>
      <ExampleButton variant="danger">Third</ExampleButton>
    </div>
  );
}
```

## Testing

### Unit Testing

```javascript
import { render, fireEvent, screen } from '@testing-library/react';
import { ExampleButton } from 'demo-abc/components';

test('renders button with text', () => {
  render(<ExampleButton>Click me</ExampleButton>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});

test('handles click events', () => {
  const handleClick = jest.fn();
  render(<ExampleButton onClick={handleClick}>Click me</ExampleButton>);
  
  fireEvent.click(screen.getByText('Click me'));
  expect(handleClick).toHaveBeenCalledTimes(1);
});

test('applies disabled state', () => {
  render(<ExampleButton disabled>Disabled</ExampleButton>);
  expect(screen.getByText('Disabled')).toBeDisabled();
});
```

### Integration Testing

```javascript
test('button works in form', () => {
  const handleSubmit = jest.fn();
  
  render(
    <form onSubmit={handleSubmit}>
      <ExampleButton type="submit">Submit</ExampleButton>
    </form>
  );
  
  fireEvent.click(screen.getByText('Submit'));
  expect(handleSubmit).toHaveBeenCalled();
});
```

## Performance Considerations

1. **Memoization**: Use `React.memo` for buttons that don't change often
2. **Event Handlers**: Avoid creating new functions on every render
3. **Loading States**: Implement proper loading state management
4. **Accessibility**: Ensure proper ARIA attributes for screen readers

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+
- Internet Explorer 11 (with polyfills)

## Migration Guide

### From v1 to v2

```jsx
// v1
<ExampleButton color="primary" size="lg">
  Button
</ExampleButton>

// v2
<ExampleButton variant="primary" size="large">
  Button
</ExampleButton>
```

### From v2 to v3

```jsx
// v2
<ExampleButton loading={true}>
  Button
</ExampleButton>

// v3
<ExampleButton loading>
  Button
</ExampleButton>
```

## Troubleshooting

### Common Issues

1. **Button not responding to clicks**
   - Check if `disabled` prop is set to `true`
   - Verify `onClick` handler is properly defined
   - Ensure button is not covered by other elements

2. **Styling not applied**
   - Check if CSS classes are properly imported
   - Verify CSS specificity
   - Ensure no conflicting styles

3. **Accessibility issues**
   - Add proper `ariaLabel` for icon-only buttons
   - Ensure keyboard navigation works
   - Check color contrast ratios

### Debug Mode

```jsx
<ExampleButton
  debug
  onClick={() => console.log('Button clicked')}
>
  Debug Button
</ExampleButton>
```