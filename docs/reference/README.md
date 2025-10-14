# Reference Documentation

This directory contains complete reference documentation for all public APIs, types, and interfaces in the Demo_ABC project.

## Table of Contents

- [API Reference](#api-reference)
- [Type Definitions](#type-definitions)
- [Configuration Options](#configuration-options)
- [Error Codes](#error-codes)
- [Changelog](#changelog)

## API Reference

### Core Classes

#### DemoABC

Main class for interacting with the Demo_ABC API.

```typescript
class DemoABC {
  constructor(config: DemoABCConfig);
  
  // Authentication
  auth: AuthManager;
  
  // Data operations
  data: DataManager;
  
  // Utility methods
  initialize(): Promise<void>;
  destroy(): Promise<void>;
  isInitialized(): boolean;
}
```

#### AuthManager

Handles authentication and user management.

```typescript
class AuthManager {
  // Authentication methods
  login(credentials: LoginCredentials): Promise<User>;
  logout(): Promise<void>;
  refreshToken(): Promise<string>;
  isAuthenticated(): boolean;
  
  // User management
  getCurrentUser(): Promise<User>;
  updateProfile(updates: UserUpdate): Promise<User>;
  changePassword(oldPassword: string, newPassword: string): Promise<void>;
}
```

#### DataManager

Manages data operations and CRUD functionality.

```typescript
class DataManager {
  // CRUD operations
  create(data: CreateDataInput): Promise<DataItem>;
  read(id: string): Promise<DataItem>;
  update(id: string, updates: UpdateDataInput): Promise<DataItem>;
  delete(id: string): Promise<void>;
  list(options?: ListOptions): Promise<DataListResult>;
  
  // Search and filtering
  search(query: SearchQuery): Promise<DataListResult>;
  filter(criteria: FilterCriteria): Promise<DataListResult>;
}
```

### API Methods

#### Authentication Methods

##### login(credentials)

Authenticates a user with email and password.

**Parameters:**
- `credentials` (LoginCredentials): Login credentials object

**Returns:** Promise<User>

**Example:**
```javascript
const user = await demo.auth.login({
  email: 'user@example.com',
  password: 'password123'
});
```

##### logout()

Logs out the current user and clears authentication state.

**Returns:** Promise<void>

**Example:**
```javascript
await demo.auth.logout();
```

##### refreshToken()

Refreshes the authentication token.

**Returns:** Promise<string>

**Example:**
```javascript
const newToken = await demo.auth.refreshToken();
```

#### Data Methods

##### create(data)

Creates a new data item.

**Parameters:**
- `data` (CreateDataInput): Data to create

**Returns:** Promise<DataItem>

**Example:**
```javascript
const item = await demo.data.create({
  name: 'New Item',
  description: 'Item description',
  category: 'examples'
});
```

##### read(id)

Retrieves a data item by ID.

**Parameters:**
- `id` (string): Item ID

**Returns:** Promise<DataItem>

**Example:**
```javascript
const item = await demo.data.read('item-123');
```

##### update(id, updates)

Updates an existing data item.

**Parameters:**
- `id` (string): Item ID
- `updates` (UpdateDataInput): Updates to apply

**Returns:** Promise<DataItem>

**Example:**
```javascript
const updatedItem = await demo.data.update('item-123', {
  name: 'Updated Name',
  description: 'Updated description'
});
```

##### delete(id)

Deletes a data item.

**Parameters:**
- `id` (string): Item ID

**Returns:** Promise<void>

**Example:**
```javascript
await demo.data.delete('item-123');
```

##### list(options)

Lists data items with optional filtering and pagination.

**Parameters:**
- `options` (ListOptions, optional): List options

**Returns:** Promise<DataListResult>

**Example:**
```javascript
const result = await demo.data.list({
  limit: 10,
  offset: 0,
  filter: { category: 'examples' },
  sort: { field: 'createdAt', order: 'desc' }
});
```

## Type Definitions

### Core Types

#### DemoABCConfig

Configuration object for DemoABC initialization.

```typescript
interface DemoABCConfig {
  apiKey: string;
  baseURL?: string;
  version?: string;
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  auth?: AuthConfig;
  logging?: LoggingConfig;
  cache?: CacheConfig;
}
```

#### LoginCredentials

Credentials for user authentication.

```typescript
interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}
```

#### User

User object structure.

```typescript
interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
}
```

#### DataItem

Data item structure.

```typescript
interface DataItem {
  id: string;
  name: string;
  description?: string;
  category: string;
  tags: string[];
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}
```

#### CreateDataInput

Input for creating new data items.

```typescript
interface CreateDataInput {
  name: string;
  description?: string;
  category: string;
  tags?: string[];
  metadata?: Record<string, any>;
}
```

#### UpdateDataInput

Input for updating data items.

```typescript
interface UpdateDataInput {
  name?: string;
  description?: string;
  category?: string;
  tags?: string[];
  metadata?: Record<string, any>;
}
```

#### ListOptions

Options for listing data items.

```typescript
interface ListOptions {
  limit?: number;
  offset?: number;
  filter?: FilterCriteria;
  sort?: SortOptions;
  include?: string[];
}
```

#### FilterCriteria

Criteria for filtering data items.

```typescript
interface FilterCriteria {
  category?: string;
  tags?: string[];
  createdBy?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
  search?: string;
}
```

#### SortOptions

Options for sorting data items.

```typescript
interface SortOptions {
  field: string;
  order: 'asc' | 'desc';
}
```

#### DataListResult

Result of listing data items.

```typescript
interface DataListResult {
  items: DataItem[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}
```

### Configuration Types

#### AuthConfig

Authentication configuration.

```typescript
interface AuthConfig {
  type: 'bearer' | 'basic' | 'api-key';
  token?: string;
  username?: string;
  password?: string;
  apiKey?: string;
}
```

#### LoggingConfig

Logging configuration.

```typescript
interface LoggingConfig {
  level: 'debug' | 'info' | 'warn' | 'error';
  enableConsole: boolean;
  enableFile?: boolean;
  logFile?: string;
}
```

#### CacheConfig

Caching configuration.

```typescript
interface CacheConfig {
  enabled: boolean;
  ttl: number;
  maxSize: number;
  storage?: 'memory' | 'redis';
}
```

### Error Types

#### APIError

Base error class for API-related errors.

```typescript
class APIError extends Error {
  statusCode: number;
  details: Record<string, any>;
  timestamp: Date;
}
```

#### ValidationError

Error for validation failures.

```typescript
class ValidationError extends APIError {
  field: string;
  value: any;
  constraint: string;
}
```

#### AuthenticationError

Error for authentication failures.

```typescript
class AuthenticationError extends APIError {
  code: 'INVALID_CREDENTIALS' | 'TOKEN_EXPIRED' | 'TOKEN_INVALID';
}
```

#### NetworkError

Error for network-related failures.

```typescript
class NetworkError extends APIError {
  code: 'TIMEOUT' | 'CONNECTION_FAILED' | 'SERVER_ERROR';
}
```

## Configuration Options

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `API_KEY` | API key for authentication | - | Yes |
| `API_BASE_URL` | Base URL for API requests | `https://api.demo-abc.com` | No |
| `API_VERSION` | API version to use | `v1` | No |
| `NODE_ENV` | Environment (development/production) | `development` | No |
| `DEBUG` | Enable debug logging | `false` | No |
| `TIMEOUT` | Request timeout in milliseconds | `30000` | No |
| `RETRIES` | Number of retry attempts | `3` | No |

### Configuration Object

```typescript
const config: DemoABCConfig = {
  // Required
  apiKey: 'your-api-key',
  
  // Optional
  baseURL: 'https://api.demo-abc.com',
  version: 'v1',
  timeout: 30000,
  retries: 3,
  retryDelay: 1000,
  
  // Authentication
  auth: {
    type: 'bearer',
    token: 'your-token'
  },
  
  // Logging
  logging: {
    level: 'info',
    enableConsole: true
  },
  
  // Caching
  cache: {
    enabled: true,
    ttl: 300,
    maxSize: 1000
  }
};
```

## Error Codes

### HTTP Status Codes

| Code | Name | Description |
|------|------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid request parameters |
| 401 | Unauthorized | Authentication required |
| 403 | Forbidden | Access denied |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource already exists |
| 422 | Unprocessable Entity | Validation failed |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server error |
| 502 | Bad Gateway | Gateway error |
| 503 | Service Unavailable | Service temporarily unavailable |

### Custom Error Codes

| Code | Description |
|------|-------------|
| `INVALID_CREDENTIALS` | Invalid email or password |
| `TOKEN_EXPIRED` | Authentication token has expired |
| `TOKEN_INVALID` | Authentication token is invalid |
| `VALIDATION_FAILED` | Input validation failed |
| `RESOURCE_NOT_FOUND` | Requested resource not found |
| `PERMISSION_DENIED` | Insufficient permissions |
| `RATE_LIMIT_EXCEEDED` | Too many requests |
| `NETWORK_ERROR` | Network connection failed |
| `TIMEOUT` | Request timed out |

## Changelog

### Version 1.0.0 (2024-01-01)

#### Added
- Initial release
- Core API functionality
- Authentication system
- Data management
- Comprehensive documentation

#### Features
- User authentication and authorization
- CRUD operations for data items
- Search and filtering capabilities
- Caching support
- Error handling and logging
- TypeScript support

### Version 1.1.0 (2024-01-15)

#### Added
- Advanced search functionality
- Bulk operations
- Real-time updates
- Enhanced error handling

#### Changed
- Improved performance
- Updated API responses
- Enhanced documentation

### Version 1.2.0 (2024-02-01)

#### Added
- Webhook support
- File upload capabilities
- Advanced caching options
- Monitoring and analytics

#### Fixed
- Memory leak in long-running processes
- Authentication token refresh issues
- Error handling improvements

---

For the most up-to-date information, see the [GitHub releases](https://github.com/your-org/demo-abc/releases).