# Data Management API

This document covers all data management APIs and methods in the Demo_ABC library.

## Overview

The data management system provides comprehensive CRUD operations with support for:
- Creating, reading, updating, and deleting data items
- Advanced search and filtering capabilities
- Pagination and sorting
- Bulk operations
- Data validation
- Caching and performance optimization

## Data Manager

The `DataManager` class handles all data operations.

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
  
  // Bulk operations
  bulkCreate(items: CreateDataInput[]): Promise<DataItem[]>;
  bulkUpdate(updates: BulkUpdateInput[]): Promise<DataItem[]>;
  bulkDelete(ids: string[]): Promise<void>;
  
  // Utility methods
  count(criteria?: FilterCriteria): Promise<number>;
  exists(id: string): Promise<boolean>;
  validate(data: any): Promise<ValidationResult>;
}
```

## CRUD Operations

### create(data)

Creates a new data item.

**Parameters:**
- `data` (CreateDataInput): Data to create
  - `name` (string): Item name (required)
  - `description` (string, optional): Item description
  - `category` (string): Item category (required)
  - `tags` (string[], optional): Item tags
  - `metadata` (Record<string, any>, optional): Additional metadata

**Returns:** Promise<DataItem>

**Example:**
```javascript
try {
  const item = await demo.data.create({
    name: 'New Item',
    description: 'This is a new item',
    category: 'examples',
    tags: ['demo', 'example'],
    metadata: {
      priority: 'high',
      source: 'api'
    }
  });
  console.log('Created item:', item);
} catch (error) {
  console.error('Creation failed:', error.message);
}
```

### read(id)

Retrieves a data item by ID.

**Parameters:**
- `id` (string): Item ID

**Returns:** Promise<DataItem>

**Example:**
```javascript
try {
  const item = await demo.data.read('item-123');
  console.log('Item:', item);
} catch (error) {
  console.error('Read failed:', error.message);
}
```

### update(id, updates)

Updates an existing data item.

**Parameters:**
- `id` (string): Item ID
- `updates` (UpdateDataInput): Updates to apply
  - `name` (string, optional): Updated name
  - `description` (string, optional): Updated description
  - `category` (string, optional): Updated category
  - `tags` (string[], optional): Updated tags
  - `metadata` (Record<string, any>, optional): Updated metadata

**Returns:** Promise<DataItem>

**Example:**
```javascript
try {
  const updatedItem = await demo.data.update('item-123', {
    name: 'Updated Item Name',
    description: 'This has been updated',
    tags: ['updated', 'modified']
  });
  console.log('Updated item:', updatedItem);
} catch (error) {
  console.error('Update failed:', error.message);
}
```

### delete(id)

Deletes a data item.

**Parameters:**
- `id` (string): Item ID

**Returns:** Promise<void>

**Example:**
```javascript
try {
  await demo.data.delete('item-123');
  console.log('Item deleted successfully');
} catch (error) {
  console.error('Delete failed:', error.message);
}
```

### list(options)

Lists data items with optional filtering and pagination.

**Parameters:**
- `options` (ListOptions, optional): List options
  - `limit` (number, optional): Maximum number of items to return (default: 50)
  - `offset` (number, optional): Number of items to skip (default: 0)
  - `filter` (FilterCriteria, optional): Filter criteria
  - `sort` (SortOptions, optional): Sort options
  - `include` (string[], optional): Fields to include in response

**Returns:** Promise<DataListResult>

**Example:**
```javascript
try {
  const result = await demo.data.list({
    limit: 10,
    offset: 0,
    filter: {
      category: 'examples',
      tags: ['demo']
    },
    sort: {
      field: 'createdAt',
      order: 'desc'
    }
  });
  console.log('Items:', result.items);
  console.log('Total:', result.total);
} catch (error) {
  console.error('List failed:', error.message);
}
```

## Search and Filtering

### search(query)

Searches data items using a search query.

**Parameters:**
- `query` (SearchQuery): Search query object
  - `text` (string): Search text
  - `fields` (string[], optional): Fields to search in
  - `fuzzy` (boolean, optional): Enable fuzzy matching
  - `highlight` (boolean, optional): Enable result highlighting

**Returns:** Promise<DataListResult>

**Example:**
```javascript
try {
  const result = await demo.data.search({
    text: 'example item',
    fields: ['name', 'description'],
    fuzzy: true,
    highlight: true
  });
  console.log('Search results:', result.items);
} catch (error) {
  console.error('Search failed:', error.message);
}
```

### filter(criteria)

Filters data items using specific criteria.

**Parameters:**
- `criteria` (FilterCriteria): Filter criteria
  - `category` (string, optional): Filter by category
  - `tags` (string[], optional): Filter by tags
  - `createdBy` (string, optional): Filter by creator
  - `dateRange` (DateRange, optional): Filter by date range
  - `search` (string, optional): Text search

**Returns:** Promise<DataListResult>

**Example:**
```javascript
try {
  const result = await demo.data.filter({
    category: 'examples',
    tags: ['demo', 'test'],
    dateRange: {
      start: new Date('2024-01-01'),
      end: new Date('2024-12-31')
    }
  });
  console.log('Filtered items:', result.items);
} catch (error) {
  console.error('Filter failed:', error.message);
}
```

## Bulk Operations

### bulkCreate(items)

Creates multiple data items in a single operation.

**Parameters:**
- `items` (CreateDataInput[]): Array of items to create

**Returns:** Promise<DataItem[]>

**Example:**
```javascript
try {
  const items = await demo.data.bulkCreate([
    {
      name: 'Item 1',
      category: 'examples',
      tags: ['bulk']
    },
    {
      name: 'Item 2',
      category: 'examples',
      tags: ['bulk']
    }
  ]);
  console.log('Created items:', items);
} catch (error) {
  console.error('Bulk create failed:', error.message);
}
```

### bulkUpdate(updates)

Updates multiple data items in a single operation.

**Parameters:**
- `updates` (BulkUpdateInput[]): Array of update operations
  - `id` (string): Item ID
  - `updates` (UpdateDataInput): Updates to apply

**Returns:** Promise<DataItem[]>

**Example:**
```javascript
try {
  const updatedItems = await demo.data.bulkUpdate([
    {
      id: 'item-1',
      updates: { name: 'Updated Item 1' }
    },
    {
      id: 'item-2',
      updates: { name: 'Updated Item 2' }
    }
  ]);
  console.log('Updated items:', updatedItems);
} catch (error) {
  console.error('Bulk update failed:', error.message);
}
```

### bulkDelete(ids)

Deletes multiple data items in a single operation.

**Parameters:**
- `ids` (string[]): Array of item IDs to delete

**Returns:** Promise<void>

**Example:**
```javascript
try {
  await demo.data.bulkDelete(['item-1', 'item-2', 'item-3']);
  console.log('Items deleted successfully');
} catch (error) {
  console.error('Bulk delete failed:', error.message);
}
```

## Utility Methods

### count(criteria)

Counts data items matching the specified criteria.

**Parameters:**
- `criteria` (FilterCriteria, optional): Filter criteria

**Returns:** Promise<number>

**Example:**
```javascript
try {
  const count = await demo.data.count({
    category: 'examples'
  });
  console.log('Item count:', count);
} catch (error) {
  console.error('Count failed:', error.message);
}
```

### exists(id)

Checks if a data item exists.

**Parameters:**
- `id` (string): Item ID

**Returns:** Promise<boolean>

**Example:**
```javascript
try {
  const exists = await demo.data.exists('item-123');
  console.log('Item exists:', exists);
} catch (error) {
  console.error('Exists check failed:', error.message);
}
```

### validate(data)

Validates data against the schema.

**Parameters:**
- `data` (any): Data to validate

**Returns:** Promise<ValidationResult>

**Example:**
```javascript
try {
  const result = await demo.data.validate({
    name: 'Test Item',
    category: 'examples'
  });
  
  if (result.isValid) {
    console.log('Data is valid');
  } else {
    console.log('Validation errors:', result.errors);
  }
} catch (error) {
  console.error('Validation failed:', error.message);
}
```

## Data Types

### DataItem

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
  updatedBy?: string;
}
```

### CreateDataInput

```typescript
interface CreateDataInput {
  name: string;
  description?: string;
  category: string;
  tags?: string[];
  metadata?: Record<string, any>;
}
```

### UpdateDataInput

```typescript
interface UpdateDataInput {
  name?: string;
  description?: string;
  category?: string;
  tags?: string[];
  metadata?: Record<string, any>;
}
```

### ListOptions

```typescript
interface ListOptions {
  limit?: number;
  offset?: number;
  filter?: FilterCriteria;
  sort?: SortOptions;
  include?: string[];
}
```

### FilterCriteria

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

### SortOptions

```typescript
interface SortOptions {
  field: string;
  order: 'asc' | 'desc';
}
```

### DataListResult

```typescript
interface DataListResult {
  items: DataItem[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}
```

### SearchQuery

```typescript
interface SearchQuery {
  text: string;
  fields?: string[];
  fuzzy?: boolean;
  highlight?: boolean;
}
```

### BulkUpdateInput

```typescript
interface BulkUpdateInput {
  id: string;
  updates: UpdateDataInput;
}
```

### ValidationResult

```typescript
interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}
```

### ValidationError

```typescript
interface ValidationError {
  field: string;
  message: string;
  code: string;
}
```

## Error Handling

### Common Errors

| Error Type | Description | Status Code |
|------------|-------------|-------------|
| `ValidationError` | Invalid input data | 400 |
| `NotFoundError` | Item not found | 404 |
| `ConflictError` | Item already exists | 409 |
| `ForbiddenError` | Insufficient permissions | 403 |
| `RateLimitError` | Too many requests | 429 |

### Error Handling Example

```javascript
try {
  const item = await demo.data.create(data);
} catch (error) {
  switch (error.constructor) {
    case ValidationError:
      console.error('Validation failed:', error.details);
      break;
    case NotFoundError:
      console.error('Item not found');
      break;
    case ConflictError:
      console.error('Item already exists');
      break;
    default:
      console.error('Unexpected error:', error.message);
  }
}
```

## Performance Considerations

1. **Pagination**: Use pagination for large datasets
2. **Filtering**: Apply filters to reduce data transfer
3. **Caching**: Enable caching for frequently accessed data
4. **Bulk Operations**: Use bulk operations for multiple items
5. **Indexing**: Ensure proper indexing for search operations

## Best Practices

1. **Validate Input**: Always validate input data before processing
2. **Handle Errors**: Implement proper error handling for all operations
3. **Use Pagination**: Implement pagination for large datasets
4. **Optimize Queries**: Use appropriate filters and sorting
5. **Cache Results**: Cache frequently accessed data
6. **Batch Operations**: Use bulk operations when possible

## Examples

### Complete CRUD Flow

```javascript
async function completeCRUDFlow() {
  try {
    // Create
    const item = await demo.data.create({
      name: 'Test Item',
      category: 'examples',
      tags: ['test', 'demo']
    });
    console.log('Created:', item);

    // Read
    const retrieved = await demo.data.read(item.id);
    console.log('Retrieved:', retrieved);

    // Update
    const updated = await demo.data.update(item.id, {
      name: 'Updated Test Item',
      tags: ['test', 'demo', 'updated']
    });
    console.log('Updated:', updated);

    // List
    const list = await demo.data.list({
      filter: { category: 'examples' },
      sort: { field: 'createdAt', order: 'desc' }
    });
    console.log('List:', list);

    // Delete
    await demo.data.delete(item.id);
    console.log('Deleted successfully');

  } catch (error) {
    console.error('CRUD flow failed:', error);
  }
}
```

### Advanced Search and Filtering

```javascript
async function advancedSearchExample() {
  try {
    // Search with highlighting
    const searchResults = await demo.data.search({
      text: 'example item',
      fields: ['name', 'description'],
      fuzzy: true,
      highlight: true
    });
    console.log('Search results:', searchResults);

    // Complex filtering
    const filteredResults = await demo.data.filter({
      category: 'examples',
      tags: ['demo', 'test'],
      dateRange: {
        start: new Date('2024-01-01'),
        end: new Date('2024-12-31')
      },
      search: 'important'
    });
    console.log('Filtered results:', filteredResults);

  } catch (error) {
    console.error('Search failed:', error);
  }
}
```