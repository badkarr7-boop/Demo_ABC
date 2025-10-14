# Authentication API

This document covers all authentication-related APIs and methods in the Demo_ABC library.

## Overview

The authentication system provides secure user management with support for:
- Email/password authentication
- Token-based authentication
- Session management
- Password reset functionality
- User profile management

## Authentication Manager

The `AuthManager` class handles all authentication operations.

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
  
  // Password reset
  requestPasswordReset(email: string): Promise<void>;
  resetPassword(token: string, newPassword: string): Promise<void>;
  
  // Session management
  getSession(): Promise<Session>;
  extendSession(): Promise<Session>;
}
```

## Methods

### login(credentials)

Authenticates a user with email and password.

**Parameters:**
- `credentials` (LoginCredentials): Login credentials object
  - `email` (string): User's email address
  - `password` (string): User's password
  - `rememberMe` (boolean, optional): Whether to remember the user

**Returns:** Promise<User>

**Example:**
```javascript
try {
  const user = await demo.auth.login({
    email: 'user@example.com',
    password: 'password123',
    rememberMe: true
  });
  console.log('Logged in:', user);
} catch (error) {
  console.error('Login failed:', error.message);
}
```

**Error Handling:**
- `ValidationError` - Invalid email or password format
- `AuthenticationError` - Invalid credentials
- `NetworkError` - Connection issues

### logout()

Logs out the current user and clears authentication state.

**Returns:** Promise<void>

**Example:**
```javascript
try {
  await demo.auth.logout();
  console.log('Logged out successfully');
} catch (error) {
  console.error('Logout failed:', error.message);
}
```

### refreshToken()

Refreshes the authentication token.

**Returns:** Promise<string> - New authentication token

**Example:**
```javascript
try {
  const newToken = await demo.auth.refreshToken();
  console.log('Token refreshed:', newToken);
} catch (error) {
  console.error('Token refresh failed:', error.message);
}
```

### isAuthenticated()

Checks if the user is currently authenticated.

**Returns:** boolean

**Example:**
```javascript
if (demo.auth.isAuthenticated()) {
  console.log('User is authenticated');
} else {
  console.log('User is not authenticated');
}
```

### getCurrentUser()

Retrieves the current authenticated user's information.

**Returns:** Promise<User>

**Example:**
```javascript
try {
  const user = await demo.auth.getCurrentUser();
  console.log('Current user:', user);
} catch (error) {
  console.error('Failed to get current user:', error.message);
}
```

### updateProfile(updates)

Updates the current user's profile information.

**Parameters:**
- `updates` (UserUpdate): Profile updates object
  - `name` (string, optional): User's display name
  - `email` (string, optional): User's email address
  - `avatar` (string, optional): User's avatar URL

**Returns:** Promise<User>

**Example:**
```javascript
try {
  const updatedUser = await demo.auth.updateProfile({
    name: 'John Doe',
    email: 'john.doe@example.com'
  });
  console.log('Profile updated:', updatedUser);
} catch (error) {
  console.error('Profile update failed:', error.message);
}
```

### changePassword(oldPassword, newPassword)

Changes the user's password.

**Parameters:**
- `oldPassword` (string): Current password
- `newPassword` (string): New password

**Returns:** Promise<void>

**Example:**
```javascript
try {
  await demo.auth.changePassword('oldPassword123', 'newPassword456');
  console.log('Password changed successfully');
} catch (error) {
  console.error('Password change failed:', error.message);
}
```

### requestPasswordReset(email)

Requests a password reset for the specified email.

**Parameters:**
- `email` (string): User's email address

**Returns:** Promise<void>

**Example:**
```javascript
try {
  await demo.auth.requestPasswordReset('user@example.com');
  console.log('Password reset email sent');
} catch (error) {
  console.error('Password reset request failed:', error.message);
}
```

### resetPassword(token, newPassword)

Resets the password using a reset token.

**Parameters:**
- `token` (string): Password reset token
- `newPassword` (string): New password

**Returns:** Promise<void>

**Example:**
```javascript
try {
  await demo.auth.resetPassword('reset-token-123', 'newPassword456');
  console.log('Password reset successfully');
} catch (error) {
  console.error('Password reset failed:', error.message);
}
```

### getSession()

Retrieves the current session information.

**Returns:** Promise<Session>

**Example:**
```javascript
try {
  const session = await demo.auth.getSession();
  console.log('Session:', session);
} catch (error) {
  console.error('Failed to get session:', error.message);
}
```

### extendSession()

Extends the current session.

**Returns:** Promise<Session>

**Example:**
```javascript
try {
  const extendedSession = await demo.auth.extendSession();
  console.log('Session extended:', extendedSession);
} catch (error) {
  console.error('Session extension failed:', error.message);
}
```

## Data Types

### LoginCredentials

```typescript
interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}
```

### User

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

### UserUpdate

```typescript
interface UserUpdate {
  name?: string;
  email?: string;
  avatar?: string;
}
```

### Session

```typescript
interface Session {
  token: string;
  expiresAt: Date;
  refreshToken: string;
  refreshExpiresAt: Date;
  user: User;
}
```

### UserRole

```typescript
type UserRole = 'admin' | 'user' | 'moderator';
```

## Error Handling

### Common Errors

| Error Type | Description | Status Code |
|------------|-------------|-------------|
| `ValidationError` | Invalid input format | 400 |
| `AuthenticationError` | Invalid credentials | 401 |
| `ForbiddenError` | Insufficient permissions | 403 |
| `NotFoundError` | User not found | 404 |
| `ConflictError` | Email already exists | 409 |
| `RateLimitError` | Too many requests | 429 |

### Error Handling Example

```javascript
try {
  const user = await demo.auth.login(credentials);
} catch (error) {
  switch (error.constructor) {
    case ValidationError:
      console.error('Invalid input:', error.details);
      break;
    case AuthenticationError:
      console.error('Invalid credentials');
      break;
    case NetworkError:
      console.error('Network error:', error.message);
      break;
    default:
      console.error('Unexpected error:', error.message);
  }
}
```

## Security Considerations

1. **Password Requirements**: Passwords must meet minimum security requirements
2. **Token Expiration**: Tokens have limited lifetime for security
3. **Rate Limiting**: Login attempts are rate-limited to prevent brute force
4. **HTTPS Only**: All authentication requests must use HTTPS
5. **Token Storage**: Store tokens securely (not in localStorage for production)

## Best Practices

1. **Always handle errors** - Authentication can fail for various reasons
2. **Check authentication status** - Verify user is logged in before making requests
3. **Refresh tokens proactively** - Refresh tokens before they expire
4. **Secure storage** - Use secure storage for sensitive data
5. **Logout on errors** - Clear authentication state on critical errors

## Examples

### Complete Authentication Flow

```javascript
async function completeAuthFlow() {
  try {
    // Check if already authenticated
    if (demo.auth.isAuthenticated()) {
      console.log('Already authenticated');
      return;
    }

    // Login
    const user = await demo.auth.login({
      email: 'user@example.com',
      password: 'password123'
    });
    console.log('Logged in:', user);

    // Get current user
    const currentUser = await demo.auth.getCurrentUser();
    console.log('Current user:', currentUser);

    // Update profile
    const updatedUser = await demo.auth.updateProfile({
      name: 'Updated Name'
    });
    console.log('Profile updated:', updatedUser);

    // Get session
    const session = await demo.auth.getSession();
    console.log('Session:', session);

  } catch (error) {
    console.error('Authentication flow failed:', error);
  }
}
```

### Password Reset Flow

```javascript
async function passwordResetFlow() {
  try {
    // Request password reset
    await demo.auth.requestPasswordReset('user@example.com');
    console.log('Password reset email sent');

    // User clicks link in email and gets token
    const resetToken = 'token-from-email';

    // Reset password
    await demo.auth.resetPassword(resetToken, 'newPassword123');
    console.log('Password reset successfully');

  } catch (error) {
    console.error('Password reset failed:', error);
  }
}
```