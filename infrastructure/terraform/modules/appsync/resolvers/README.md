# TickOff AppSync Resolvers

This directory contains the AppSync resolver implementations for the TickOff application, organized by version.

## Resolver Structure

### Current Resolvers
- `queries/` - Current production resolvers (always points to the latest version)
- `mutations/` - Current production resolvers (always points to the latest version)

### Versioned Resolvers
- `v1.0/` - Version 1.0 resolvers (original implementation)
- `v1.1/` - Version 1.1 resolvers (with tags and advanced filtering)

### Documentation
- `CHANGELOG.md` - Detailed changelog of resolver changes
- `README.md` - This file

## Resolver Versioning Strategy

### Why Version Resolvers?
1. **Backward Compatibility**: Maintain history of resolver changes
2. **Rollback Capability**: Easy rollback to previous versions if needed
3. **Development Tracking**: Clear documentation of feature evolution
4. **Team Collaboration**: Better understanding of resolver evolution

### Version Naming Convention
- `v{Major}.{Minor}/` - Versioned resolver directories
- `queries/` and `mutations/` - Always point to the latest version

### Current Version: 1.1

**New Features:**
- ✅ Tags support for better task organization
- ✅ Advanced filtering with date ranges and tag-based search
- ✅ Enhanced query structure with filter input objects
- ✅ Client-side search term filtering

**Breaking Changes:**
- `listTasks` resolver now uses `TaskFilterInput` instead of individual parameters

## Working with Resolver Versions

### Development Workflow

1. **For New Features:**
   ```bash
   # Copy current resolvers to new version
   cp -r queries v1.2/queries
   cp -r mutations v1.2/mutations
   
   # Make changes to v1.2 resolvers
   # Update current resolvers to point to new version
   # Update CHANGELOG.md
   ```

2. **For Hotfixes:**
   ```bash
   # Make changes directly to current resolvers
   # Update version number in resolver headers
   # Document changes in CHANGELOG.md
   ```

### Deployment Process

1. **Staging Deployment:**
   ```bash
   # Deploy new resolver version to staging
   # Test with staging frontend
   # Verify backward compatibility
   ```

2. **Production Deployment:**
   ```bash
   # Deploy resolver changes
   # Update AppSync configuration
   # Deploy frontend updates
   # Monitor for issues
   ```

## Resolver Overview

### Query Resolvers

#### `listTasks`
- **Purpose**: Retrieve filtered list of tasks for a user
- **V1.0**: Basic filtering by status, category, priority
- **V1.1**: Advanced filtering with date ranges, tags, and search terms

#### `getTask`
- **Purpose**: Retrieve a single task by ID
- **Versions**: No changes between V1.0 and V1.1

### Mutation Resolvers

#### `createTask`
- **Purpose**: Create a new task
- **V1.0**: Basic task fields
- **V1.1**: Added tags field support

#### `updateTask`
- **Purpose**: Update an existing task
- **V1.0**: Basic task field updates
- **V1.1**: Added tags field updates

#### `deleteTask`
- **Purpose**: Delete a task
- **Versions**: No changes between V1.0 and V1.1

## DynamoDB Integration

### Data Model
- **Partition Key**: `USER#{userId}`
- **Sort Key**: `TASK#{taskId}`
- **Attributes**: All task fields including new tags field

### Filtering Strategies

#### V1.0 Filtering
```javascript
// Simple filter expressions
if (status) {
  filterExpression += ' AND #status = :status';
}
```

#### V1.1 Advanced Filtering
```javascript
// Complex filter expressions with multiple conditions
if (filter.startDate && filter.endDate) {
  filterExpressions.push('#dueDate BETWEEN :startDate AND :endDate');
}

if (filter.tags && filter.tags.length > 0) {
  const tagConditions = filter.tags.map((tag, index) => {
    return `contains(#tags, :tag${index})`;
  });
  filterExpressions.push(`(${tagConditions.join(' OR ')})`);
}
```

## Migration Guidelines

### From V1.0 to V1.1

**Frontend Changes Required:**
```typescript
// Old V1.0 query
const { data } = await client.graphql({
  query: queries.listTasks,
  variables: {
    userId,
    status: 'TODO',
    category: 'WORK',
    limit: 10
  }
});

// New V1.1 query
const { data } = await client.graphql({
  query: queries.listTasks,
  variables: {
    userId,
    filter: {
      status: 'TODO',
      category: 'WORK',
      startDate: '2024-01-01T00:00:00Z',
      tags: ['urgent', 'frontend']
    },
    limit: 10
  }
});
```

**Backend Changes:**
- Update resolvers to handle new filter structure
- Add tags field support to DynamoDB operations
- Implement date range filtering logic

## Best Practices

1. **Always document breaking changes** in CHANGELOG.md
2. **Test backward compatibility** before deploying
3. **Use semantic versioning** for resolver versions
4. **Keep versioned resolvers** for at least 2 major versions
5. **Update frontend gradually** to handle new resolver features

## Performance Optimization

### V1.1 Enhancements
- **Efficient Date Filtering**: Uses DynamoDB BETWEEN operator
- **Tag Search**: Uses CONTAINS operator for tag-based filtering
- **Client-Side Search**: Text search handled in response function
- **Combined Filters**: Multiple filter types applied efficiently

### Optimization Tips
- Use appropriate DynamoDB indexes
- Implement pagination for large result sets
- Consider caching for frequently accessed data
- Monitor resolver performance metrics

## Troubleshooting

### Common Issues

1. **Resolver Errors:**
   - Check for syntax errors in resolver code
   - Verify DynamoDB table structure
   - Ensure proper error handling

2. **Breaking Changes:**
   - Review CHANGELOG.md for breaking changes
   - Update frontend queries accordingly
   - Test with staging environment first

3. **Performance Issues:**
   - Monitor DynamoDB read/write capacity
   - Check for inefficient filter expressions
   - Consider adding appropriate indexes

## Testing Strategy

### Unit Testing
- Test individual resolver functions
- Mock DynamoDB responses
- Verify error handling

### Integration Testing
- Test resolver with actual DynamoDB
- Verify filter combinations work correctly
- Test pagination and large datasets

### End-to-End Testing
- Test complete user workflows
- Verify frontend-backend integration
- Test performance under load

## Future Considerations

- **Advanced Search**: Consider Elasticsearch integration
- **Bulk Operations**: Add support for bulk operations
- **Caching**: Implement resolver-level caching
- **Analytics**: Add resolver metrics and monitoring
- **Rate Limiting**: Implement rate limiting for high traffic
