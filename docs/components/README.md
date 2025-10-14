# Component Documentation

This directory contains comprehensive documentation for all UI components, their props, usage examples, and styling guidelines.

## Table of Contents

- [Component Overview](#component-overview)
- [Props Documentation](#props-documentation)
- [Usage Examples](#usage-examples)
- [Styling Guidelines](#styling-guidelines)
- [Accessibility](#accessibility)

## Component Overview

### Example Component

```jsx
/**
 * ExampleButton - A reusable button component
 * 
 * @component
 * @example
 * <ExampleButton 
 *   variant="primary" 
 *   size="large" 
 *   onClick={handleClick}
 * >
 *   Click me
 * </ExampleButton>
 */
const ExampleButton = ({ 
  children, 
  variant = 'default', 
  size = 'medium', 
  disabled = false, 
  onClick 
}) => {
  // Component implementation
};
```

## Props Documentation

### ExampleButton Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | - | Button content |
| `variant` | `'primary' \| 'secondary' \| 'danger'` | `'default'` | Button style variant |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Button size |
| `disabled` | `boolean` | `false` | Disable button interaction |
| `onClick` | `function` | - | Click handler function |

## Usage Examples

### Basic Usage

```jsx
import { ExampleButton } from './components/ExampleButton';

function App() {
  const handleClick = () => {
    console.log('Button clicked!');
  };

  return (
    <ExampleButton onClick={handleClick}>
      Click me
    </ExampleButton>
  );
}
```

### Advanced Usage

```jsx
import { ExampleButton } from './components/ExampleButton';

function FormActions() {
  return (
    <div className="form-actions">
      <ExampleButton 
        variant="secondary" 
        size="small"
        onClick={handleCancel}
      >
        Cancel
      </ExampleButton>
      <ExampleButton 
        variant="primary" 
        size="large"
        onClick={handleSubmit}
      >
        Submit
      </ExampleButton>
    </div>
  );
}
```

## Styling Guidelines

### CSS Classes

Components use the following CSS class naming convention:
- `.component-name` - Base component class
- `.component-name--variant` - Variant modifier
- `.component-name--size` - Size modifier
- `.component-name--state` - State modifier (disabled, active, etc.)

### Example CSS

```css
.example-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-family: inherit;
  font-weight: 500;
  transition: all 0.2s ease;
}

.example-button--primary {
  background-color: #007bff;
  color: white;
}

.example-button--primary:hover {
  background-color: #0056b3;
}

.example-button--large {
  padding: 12px 24px;
  font-size: 16px;
}

.example-button--disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
```

## Accessibility

### ARIA Attributes

All components should include appropriate ARIA attributes:

```jsx
<ExampleButton
  aria-label="Submit form"
  aria-describedby="submit-help"
  role="button"
  tabIndex={0}
>
  Submit
</ExampleButton>
```

### Keyboard Navigation

- All interactive components should be keyboard accessible
- Use appropriate tab order
- Support Enter and Space key activation
- Provide focus indicators

## Component Development Guidelines

1. **Props Interface**: Define clear TypeScript interfaces for all props
2. **Default Values**: Provide sensible defaults for optional props
3. **Error Boundaries**: Handle errors gracefully
4. **Testing**: Include unit tests for all components
5. **Documentation**: Document all props, events, and usage patterns

## Contributing

When adding new components:

1. Create a new file in this directory for the component
2. Follow the documentation format shown above
3. Include comprehensive examples and prop tables
4. Add accessibility guidelines
5. Update this README with links to new component documentation