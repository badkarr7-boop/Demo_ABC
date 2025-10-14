# React Integration Examples

This document provides comprehensive examples of integrating the Demo_ABC library with React applications.

## Table of Contents

- [Basic Integration](#basic-integration)
- [Custom Hooks](#custom-hooks)
- [Context API](#context-api)
- [Form Handling](#form-handling)
- [State Management](#state-management)
- [Error Boundaries](#error-boundaries)
- [Performance Optimization](#performance-optimization)

## Basic Integration

### Simple Component

```jsx
import React, { useState, useEffect } from 'react';
import { DemoABC } from 'demo-abc';

function BasicExample() {
  const [demo, setDemo] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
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
      setData(result.items);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Basic Integration Example</h2>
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

export default BasicExample;
```

### With Error Handling

```jsx
import React, { useState, useEffect } from 'react';
import { DemoABC, APIError, ValidationError } from 'demo-abc';

function ErrorHandlingExample() {
  const [demo, setDemo] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initDemo = async () => {
      try {
        const instance = new DemoABC({
          apiKey: process.env.REACT_APP_API_KEY
        });
        await instance.initialize();
        setDemo(instance);
      } catch (err) {
        setError('Failed to initialize DemoABC');
        console.error('Initialization error:', err);
      }
    };

    initDemo();
  }, []);

  const loadData = async () => {
    if (!demo) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await demo.data.list();
      setData(result.items);
    } catch (err) {
      if (err instanceof APIError) {
        setError(`API Error: ${err.message}`);
      } else if (err instanceof ValidationError) {
        setError(`Validation Error: ${err.message}`);
      } else {
        setError(`Unexpected error: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <div className="error">
        <h2>Error</h2>
        <p>{error}</p>
        <button onClick={() => setError(null)}>Dismiss</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Error Handling Example</h2>
      <button onClick={loadData} disabled={loading || !demo}>
        {loading ? 'Loading...' : 'Load Data'}
      </button>
      
      {error && <div className="error">{error}</div>}
      
      <div>
        {data.map(item => (
          <div key={item.id}>{item.name}</div>
        ))}
      </div>
    </div>
  );
}

export default ErrorHandlingExample;
```

## Custom Hooks

### useDemoABC Hook

```jsx
import { useState, useEffect, useCallback } from 'react';
import { DemoABC } from 'demo-abc';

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

  const destroy = useCallback(async () => {
    if (demo) {
      await demo.destroy();
      setDemo(null);
    }
  }, [demo]);

  return { 
    demo, 
    loading, 
    error, 
    executeOperation,
    destroy
  };
}

export default useDemoABC;
```

### useData Hook

```jsx
import { useState, useEffect, useCallback } from 'react';
import { useDemoABC } from './useDemoABC';

function useData(apiKey) {
  const { demo, loading: demoLoading, error: demoError } = useDemoABC(apiKey);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadData = useCallback(async (options = {}) => {
    if (!demo) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await demo.data.list(options);
      setData(result.items);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [demo]);

  const createItem = useCallback(async (itemData) => {
    if (!demo) return;
    
    try {
      const newItem = await demo.data.create(itemData);
      setData(prev => [...prev, newItem]);
      return newItem;
    } catch (err) {
      setError(err);
      throw err;
    }
  }, [demo]);

  const updateItem = useCallback(async (id, updates) => {
    if (!demo) return;
    
    try {
      const updatedItem = await demo.data.update(id, updates);
      setData(prev => prev.map(item => 
        item.id === id ? updatedItem : item
      ));
      return updatedItem;
    } catch (err) {
      setError(err);
      throw err;
    }
  }, [demo]);

  const deleteItem = useCallback(async (id) => {
    if (!demo) return;
    
    try {
      await demo.data.delete(id);
      setData(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      setError(err);
      throw err;
    }
  }, [demo]);

  useEffect(() => {
    if (demo && !demoLoading) {
      loadData();
    }
  }, [demo, demoLoading, loadData]);

  return {
    data,
    loading: demoLoading || loading,
    error: demoError || error,
    loadData,
    createItem,
    updateItem,
    deleteItem
  };
}

export default useData;
```

### useAuth Hook

```jsx
import { useState, useEffect, useCallback } from 'react';
import { useDemoABC } from './useDemoABC';

function useAuth(apiKey) {
  const { demo, loading: demoLoading, error: demoError } = useDemoABC(apiKey);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(async (credentials) => {
    if (!demo) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const userData = await demo.auth.login(credentials);
      setUser(userData);
      return userData;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [demo]);

  const logout = useCallback(async () => {
    if (!demo) return;
    
    try {
      await demo.auth.logout();
      setUser(null);
    } catch (err) {
      setError(err);
    }
  }, [demo]);

  const getCurrentUser = useCallback(async () => {
    if (!demo) return;
    
    try {
      const userData = await demo.auth.getCurrentUser();
      setUser(userData);
      return userData;
    } catch (err) {
      setError(err);
      throw err;
    }
  }, [demo]);

  useEffect(() => {
    if (demo && !demoLoading) {
      getCurrentUser();
    }
  }, [demo, demoLoading, getCurrentUser]);

  return {
    user,
    loading: demoLoading || loading,
    error: demoError || error,
    login,
    logout,
    getCurrentUser,
    isAuthenticated: !!user
  };
}

export default useAuth;
```

## Context API

### DemoABC Context

```jsx
import React, { createContext, useContext, useReducer } from 'react';
import { DemoABC } from 'demo-abc';

const DemoABCContext = createContext();

const initialState = {
  demo: null,
  loading: false,
  error: null,
  user: null,
  data: []
};

function demoABCReducer(state, action) {
  switch (action.type) {
    case 'INIT_START':
      return { ...state, loading: true, error: null };
    case 'INIT_SUCCESS':
      return { ...state, demo: action.payload, loading: false };
    case 'INIT_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'LOGIN_SUCCESS':
      return { ...state, user: action.payload };
    case 'LOGOUT':
      return { ...state, user: null };
    case 'DATA_LOADED':
      return { ...state, data: action.payload };
    default:
      return state;
  }
}

export function DemoABCProvider({ children, apiKey }) {
  const [state, dispatch] = useReducer(demoABCReducer, initialState);

  const initialize = async () => {
    dispatch({ type: 'INIT_START' });
    try {
      const demo = new DemoABC({ apiKey });
      await demo.initialize();
      dispatch({ type: 'INIT_SUCCESS', payload: demo });
    } catch (error) {
      dispatch({ type: 'INIT_ERROR', payload: error });
    }
  };

  const login = async (credentials) => {
    try {
      const user = await state.demo.auth.login(credentials);
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      return user;
    } catch (error) {
      dispatch({ type: 'INIT_ERROR', payload: error });
      throw error;
    }
  };

  const logout = async () => {
    try {
      await state.demo.auth.logout();
      dispatch({ type: 'LOGOUT' });
    } catch (error) {
      dispatch({ type: 'INIT_ERROR', payload: error });
    }
  };

  const loadData = async () => {
    try {
      const result = await state.demo.data.list();
      dispatch({ type: 'DATA_LOADED', payload: result.items });
    } catch (error) {
      dispatch({ type: 'INIT_ERROR', payload: error });
    }
  };

  const value = {
    ...state,
    initialize,
    login,
    logout,
    loadData
  };

  return (
    <DemoABCContext.Provider value={value}>
      {children}
    </DemoABCContext.Provider>
  );
}

export function useDemoABCContext() {
  const context = useContext(DemoABCContext);
  if (!context) {
    throw new Error('useDemoABCContext must be used within a DemoABCProvider');
  }
  return context;
}
```

### Using the Context

```jsx
import React from 'react';
import { DemoABCProvider, useDemoABCContext } from './DemoABCContext';

function App() {
  return (
    <DemoABCProvider apiKey={process.env.REACT_APP_API_KEY}>
      <MyComponent />
    </DemoABCProvider>
  );
}

function MyComponent() {
  const { 
    demo, 
    loading, 
    error, 
    user, 
    data, 
    initialize, 
    login, 
    logout, 
    loadData 
  } = useDemoABCContext();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h2>DemoABC Context Example</h2>
      {user ? (
        <div>
          <p>Welcome, {user.name}!</p>
          <button onClick={logout}>Logout</button>
          <button onClick={loadData}>Load Data</button>
          <div>
            {data.map(item => (
              <div key={item.id}>{item.name}</div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <button onClick={initialize}>Initialize</button>
          <button onClick={() => login({ email: 'test@example.com', password: 'password' })}>
            Login
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
```

## Form Handling

### Basic Form

```jsx
import React, { useState } from 'react';
import { useData } from './useData';

function DataForm() {
  const { createItem, loading, error } = useData(process.env.REACT_APP_API_KEY);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createItem(formData);
      setFormData({ name: '', description: '', category: '' });
    } catch (err) {
      console.error('Failed to create item:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      
      <div>
        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
      </div>
      
      <div>
        <label htmlFor="category">Category:</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select a category</option>
          <option value="examples">Examples</option>
          <option value="tutorials">Tutorials</option>
          <option value="guides">Guides</option>
        </select>
      </div>
      
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Item'}
      </button>
      
      {error && <div className="error">{error.message}</div>}
    </form>
  );
}

export default DataForm;
```

### Form with Validation

```jsx
import React, { useState, useEffect } from 'react';
import { useData } from './useData';

function ValidatedForm() {
  const { createItem, loading, error } = useData(process.env.REACT_APP_API_KEY);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.length < 3) return 'Name must be at least 3 characters';
        return '';
      case 'category':
        if (!value) return 'Category is required';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Validate field
    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });
    
    setErrors(newErrors);
    setTouched({
      name: true,
      description: true,
      category: true
    });
    
    if (Object.keys(newErrors).length > 0) return;
    
    try {
      await createItem(formData);
      setFormData({ name: '', description: '', category: '' });
      setTouched({});
    } catch (err) {
      console.error('Failed to create item:', err);
    }
  };

  const isFormValid = Object.values(errors).every(error => !error) && 
                     Object.values(formData).every(value => value.trim());

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          className={touched.name && errors.name ? 'error' : ''}
        />
        {touched.name && errors.name && (
          <span className="error-message">{errors.name}</span>
        )}
      </div>
      
      <div>
        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      </div>
      
      <div>
        <label htmlFor="category">Category:</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          onBlur={handleBlur}
          className={touched.category && errors.category ? 'error' : ''}
        >
          <option value="">Select a category</option>
          <option value="examples">Examples</option>
          <option value="tutorials">Tutorials</option>
          <option value="guides">Guides</option>
        </select>
        {touched.category && errors.category && (
          <span className="error-message">{errors.category}</span>
        )}
      </div>
      
      <button type="submit" disabled={loading || !isFormValid}>
        {loading ? 'Creating...' : 'Create Item'}
      </button>
      
      {error && <div className="error">{error.message}</div>}
    </form>
  );
}

export default ValidatedForm;
```

## State Management

### Redux Integration

```jsx
// store/demoABCSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { DemoABC } from 'demo-abc';

export const initializeDemoABC = createAsyncThunk(
  'demoABC/initialize',
  async (apiKey) => {
    const demo = new DemoABC({ apiKey });
    await demo.initialize();
    return demo;
  }
);

export const loginUser = createAsyncThunk(
  'demoABC/login',
  async ({ demo, credentials }) => {
    const user = await demo.auth.login(credentials);
    return user;
  }
);

export const loadData = createAsyncThunk(
  'demoABC/loadData',
  async (demo) => {
    const result = await demo.data.list();
    return result.items;
  }
);

const demoABCSlice = createSlice({
  name: 'demoABC',
  initialState: {
    demo: null,
    user: null,
    data: [],
    loading: false,
    error: null
  },
  reducers: {
    logout: (state) => {
      state.user = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeDemoABC.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(initializeDemoABC.fulfilled, (state, action) => {
        state.loading = false;
        state.demo = action.payload;
      })
      .addCase(initializeDemoABC.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(loadData.fulfilled, (state, action) => {
        state.data = action.payload;
      });
  }
});

export const { logout, clearError } = demoABCSlice.actions;
export default demoABCSlice.reducer;
```

### Using Redux

```jsx
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { initializeDemoABC, loginUser, loadData, logout } from './store/demoABCSlice';

function ReduxExample() {
  const dispatch = useDispatch();
  const { demo, user, data, loading, error } = useSelector(state => state.demoABC);

  useEffect(() => {
    dispatch(initializeDemoABC(process.env.REACT_APP_API_KEY));
  }, [dispatch]);

  const handleLogin = () => {
    dispatch(loginUser({
      demo,
      credentials: { email: 'test@example.com', password: 'password' }
    }));
  };

  const handleLoadData = () => {
    dispatch(loadData(demo));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Redux Integration Example</h2>
      {user ? (
        <div>
          <p>Welcome, {user.name}!</p>
          <button onClick={handleLogout}>Logout</button>
          <button onClick={handleLoadData}>Load Data</button>
          <div>
            {data.map(item => (
              <div key={item.id}>{item.name}</div>
            ))}
          </div>
        </div>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
}

export default ReduxExample;
```

## Error Boundaries

### Error Boundary Component

```jsx
import React from 'react';

class DemoABCErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('DemoABC Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Something went wrong with DemoABC</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => this.setState({ hasError: false, error: null })}>
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default DemoABCErrorBoundary;
```

### Using Error Boundary

```jsx
import React from 'react';
import DemoABCErrorBoundary from './DemoABCErrorBoundary';
import MyComponent from './MyComponent';

function App() {
  return (
    <DemoABCErrorBoundary>
      <MyComponent />
    </DemoABCErrorBoundary>
  );
}

export default App;
```

## Performance Optimization

### Memoized Components

```jsx
import React, { memo, useMemo, useCallback } from 'react';
import { useData } from './useData';

const DataItem = memo(({ item, onUpdate, onDelete }) => {
  const handleUpdate = useCallback(() => {
    onUpdate(item.id, { name: 'Updated ' + item.name });
  }, [item.id, item.name, onUpdate]);

  const handleDelete = useCallback(() => {
    onDelete(item.id);
  }, [item.id, onDelete]);

  return (
    <div className="data-item">
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
});

function OptimizedDataList() {
  const { data, updateItem, deleteItem, loading } = useData(process.env.REACT_APP_API_KEY);

  const memoizedData = useMemo(() => data, [data]);

  const handleUpdate = useCallback(async (id, updates) => {
    try {
      await updateItem(id, updates);
    } catch (error) {
      console.error('Update failed:', error);
    }
  }, [updateItem]);

  const handleDelete = useCallback(async (id) => {
    try {
      await deleteItem(id);
    } catch (error) {
      console.error('Delete failed:', error);
    }
  }, [deleteItem]);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Optimized Data List</h2>
      {memoizedData.map(item => (
        <DataItem
          key={item.id}
          item={item}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default OptimizedDataList;
```

### Lazy Loading

```jsx
import React, { Suspense, lazy } from 'react';

const DataList = lazy(() => import('./DataList'));
const DataForm = lazy(() => import('./DataForm'));

function LazyLoadedApp() {
  return (
    <div>
      <h1>Lazy Loaded DemoABC App</h1>
      <Suspense fallback={<div>Loading components...</div>}>
        <DataList />
        <DataForm />
      </Suspense>
    </div>
  );
}

export default LazyLoadedApp;
```

This comprehensive React integration guide provides examples for various scenarios and patterns commonly used when integrating the Demo_ABC library with React applications.