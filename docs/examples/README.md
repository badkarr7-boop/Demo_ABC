# Usage Examples

This directory contains practical examples demonstrating how to use the Demo_ABC project's APIs, components, and features.

## Table of Contents

- [Quick Start](#quick-start)
- [API Examples](#api-examples)
- [Component Examples](#component-examples)
- [Integration Examples](#integration-examples)
- [Advanced Usage](#advanced-usage)

## Quick Start

### Basic Setup

```javascript
// Import the main library
import { DemoABC } from 'demo-abc';

// Initialize the library
const demo = new DemoABC({
  apiKey: 'your-api-key',
  environment: 'development'
});

// Basic usage
async function basicExample() {
  try {
    const result = await demo.initialize();
    console.log('Initialized successfully:', result);
  } catch (error) {
    console.error('Initialization failed:', error);
  }
}
```

## API Examples

### Authentication

```javascript
// Login example
async function loginExample() {
  try {
    const user = await demo.auth.login({
      email: 'user@example.com',
      password: 'password123'
    });
    console.log('Logged in:', user);
  } catch (error) {
    console.error('Login failed:', error.message);
  }
}

// Token refresh
async function refreshTokenExample() {
  try {
    const newToken = await demo.auth.refreshToken();
    console.log('Token refreshed:', newToken);
  } catch (error) {
    console.error('Token refresh failed:', error.message);
  }
}
```

### Data Operations

```javascript
// Create data
async function createDataExample() {
  try {
    const newItem = await demo.data.create({
      name: 'Example Item',
      description: 'This is an example',
      category: 'examples'
    });
    console.log('Created:', newItem);
  } catch (error) {
    console.error('Creation failed:', error.message);
  }
}

// Read data
async function readDataExample() {
  try {
    const items = await demo.data.list({
      limit: 10,
      offset: 0,
      filter: { category: 'examples' }
    });
    console.log('Items:', items);
  } catch (error) {
    console.error('Read failed:', error.message);
  }
}

// Update data
async function updateDataExample(id) {
  try {
    const updatedItem = await demo.data.update(id, {
      name: 'Updated Item Name',
      description: 'This has been updated'
    });
    console.log('Updated:', updatedItem);
  } catch (error) {
    console.error('Update failed:', error.message);
  }
}

// Delete data
async function deleteDataExample(id) {
  try {
    await demo.data.delete(id);
    console.log('Deleted successfully');
  } catch (error) {
    console.error('Delete failed:', error.message);
  }
}
```

## Component Examples

### Basic Component Usage

```jsx
import React from 'react';
import { ExampleButton, ExampleInput, ExampleCard } from 'demo-abc/components';

function BasicExample() {
  const [inputValue, setInputValue] = React.useState('');
  const [items, setItems] = React.useState([]);

  const handleAddItem = () => {
    if (inputValue.trim()) {
      setItems([...items, { id: Date.now(), text: inputValue }]);
      setInputValue('');
    }
  };

  return (
    <div className="basic-example">
      <h2>Basic Example</h2>
      
      <ExampleCard title="Add New Item">
        <ExampleInput
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter item text"
        />
        <ExampleButton 
          onClick={handleAddItem}
          variant="primary"
        >
          Add Item
        </ExampleButton>
      </ExampleCard>

      <ExampleCard title="Items List">
        {items.map(item => (
          <div key={item.id} className="item">
            {item.text}
          </div>
        ))}
      </ExampleCard>
    </div>
  );
}
```

### Form Handling

```jsx
import React from 'react';
import { ExampleForm, ExampleInput, ExampleButton } from 'demo-abc/components';

function FormExample() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = React.useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.message) newErrors.message = 'Message is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      // Submit form data
      console.log('Submitting:', formData);
      // await demo.forms.submit(formData);
    } catch (error) {
      console.error('Submit failed:', error);
    }
  };

  return (
    <ExampleForm onSubmit={handleSubmit}>
      <ExampleInput
        label="Name"
        value={formData.name}
        onChange={(e) => handleInputChange('name', e.target.value)}
        error={errors.name}
        required
      />
      
      <ExampleInput
        label="Email"
        type="email"
        value={formData.email}
        onChange={(e) => handleInputChange('email', e.target.value)}
        error={errors.email}
        required
      />
      
      <ExampleInput
        label="Message"
        type="textarea"
        value={formData.message}
        onChange={(e) => handleInputChange('message', e.target.value)}
        error={errors.message}
        required
      />
      
      <ExampleButton type="submit" variant="primary">
        Submit
      </ExampleButton>
    </ExampleForm>
  );
}
```

## Integration Examples

### React Integration

```jsx
import React, { useEffect, useState } from 'react';
import { DemoABC } from 'demo-abc';

function ReactIntegrationExample() {
  const [demo, setDemo] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Initialize DemoABC
    const initDemo = async () => {
      try {
        const instance = new DemoABC({
          apiKey: process.env.REACT_APP_API_KEY
        });
        await instance.initialize();
        setDemo(instance);
      } catch (error) {
        console.error('Failed to initialize DemoABC:', error);
      }
    };

    initDemo();
  }, []);

  const loadData = async () => {
    if (!demo) return;
    
    setLoading(true);
    try {
      const result = await demo.data.list();
      setData(result);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>React Integration Example</h2>
      <button onClick={loadData} disabled={loading || !demo}>
        {loading ? 'Loading...' : 'Load Data'}
      </button>
      
      <div>
        {data.map(item => (
          <div key={item.id}>{item.name}</div>
        ))}
      </div>
    </div>
  );
}
```

### Node.js Integration

```javascript
const { DemoABC } = require('demo-abc');

async function nodeIntegrationExample() {
  try {
    // Initialize
    const demo = new DemoABC({
      apiKey: process.env.API_KEY,
      environment: 'production'
    });

    await demo.initialize();

    // Perform operations
    const data = await demo.data.list({ limit: 100 });
    console.log('Loaded data:', data.length, 'items');

    // Process data
    for (const item of data) {
      await demo.data.update(item.id, {
        processed: true,
        processedAt: new Date()
      });
    }

    console.log('Processing complete');
  } catch (error) {
    console.error('Integration failed:', error);
  }
}

// Run the example
nodeIntegrationExample();
```

## Advanced Usage

### Custom Hooks

```jsx
import { useState, useEffect, useCallback } from 'react';
import { DemoABC } from 'demo-abc';

// Custom hook for DemoABC integration
function useDemoABC(apiKey) {
  const [demo, setDemo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initDemo = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const instance = new DemoABC({ apiKey });
        await instance.initialize();
        
        setDemo(instance);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    if (apiKey) {
      initDemo();
    }
  }, [apiKey]);

  const executeOperation = useCallback(async (operation, ...args) => {
    if (!demo) throw new Error('DemoABC not initialized');
    return await demo[operation](...args);
  }, [demo]);

  return { demo, loading, error, executeOperation };
}

// Usage of the custom hook
function AdvancedExample() {
  const { demo, loading, error, executeOperation } = useDemoABC(
    process.env.REACT_APP_API_KEY
  );

  const handleOperation = async () => {
    try {
      const result = await executeOperation('data.list', { limit: 10 });
      console.log('Operation result:', result);
    } catch (err) {
      console.error('Operation failed:', err);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h2>Advanced Example</h2>
      <button onClick={handleOperation}>Execute Operation</button>
    </div>
  );
}
```

### Error Handling

```javascript
import { DemoABC, APIError, ValidationError } from 'demo-abc';

async function errorHandlingExample() {
  const demo = new DemoABC({ apiKey: 'your-key' });

  try {
    await demo.initialize();
    
    // This might throw different types of errors
    const result = await demo.data.create({
      // Invalid data to trigger validation error
      name: '', // Empty name should trigger validation error
      email: 'invalid-email' // Invalid email format
    });
    
  } catch (error) {
    if (error instanceof ValidationError) {
      console.error('Validation failed:', error.details);
      // Handle validation errors
    } else if (error instanceof APIError) {
      console.error('API error:', error.statusCode, error.message);
      // Handle API errors
    } else {
      console.error('Unexpected error:', error);
      // Handle unexpected errors
    }
  }
}
```

## Contributing Examples

When adding new examples:

1. Create a new file in this directory
2. Include clear, commented code
3. Show both basic and advanced usage
4. Include error handling
5. Update this README with links to new examples