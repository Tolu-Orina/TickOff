# TickOff GraphQL Schema

This directory contains the GraphQL schema definitions for the TickOff application, organized by version.

## Schema Files

### Current Schema
- `schema.graphql` - **Current production schema** (always points to the latest version)

### Versioned Schemas
- `schema-v1.1.graphql` - Version 1.1 schema with tags and advanced filtering
- `schema-v1.0.graphql` - Version 1.0 schema (original release)

### Documentation
- `CHANGELOG.md` - Detailed changelog of schema changes
- `README.md` - This file

## Schema Versioning Strategy

### Why Version Schemas?
1. **Backward Compatibility**: Maintain history of schema changes
2. **Rollback Capability**: Easy rollback to previous versions if needed
3. **Development Tracking**: Clear documentation of feature evolution
4. **Team Collaboration**: Better understanding of schema evolution

### Version Naming Convention
- `schema-v{Major}.{Minor}.graphql` - Versioned schema files
- `schema.graphql` - Always points to the latest version

### Current Version: 1.1

**New Features:**
- ✅ Tags support for better task organization
- ✅ Advanced filtering with date ranges and tag-based search
- ✅ Enhanced query structure with filter input objects

**Breaking Changes:**
- `listTasks` query now uses `TaskFilterInput` instead of individual parameters

## Working with Schema Versions

### Development Workflow

1. **For New Features:**
   ```bash
   # Copy current schema to new version
   cp schema.graphql schema-v1.2.graphql
   
   # Make changes to schema-v1.2.graphql
   # Update schema.graphql to point to new version
   # Update CHANGELOG.md
   ```

2. **For Hotfixes:**
   ```bash
   # Make changes directly to current schema
   # Update version number in schema.graphql header
   # Document changes in CHANGELOG.md
   ```

### Deployment Process

1. **Staging Deployment:**
   ```bash
   # Deploy new schema version to staging
   # Test with staging frontend
   # Verify backward compatibility
   ```

2. **Production Deployment:**
   ```bash
   # Deploy schema changes
   # Update resolvers if needed
   # Deploy frontend updates
   # Monitor for issues
   ```

## Schema Structure Overview

### Core Types
- `Task` - Main task entity with all properties
- `TaskConnection` - Pagination wrapper for task lists
- `TaskInput` - Input for creating tasks
- `TaskUpdateInput` - Input for updating tasks
- `TaskFilterInput` - Advanced filtering options

### Enums
- `TaskCategory` - Task categories (WORK, PERSONAL, etc.)
- `TaskStatus` - Task status (TODO, IN_PROGRESS, DONE)
- `TaskPriority` - Priority levels (LOW, MEDIUM, HIGH)

### Operations
- **Queries**: `getTask`, `listTasks`
- **Mutations**: `createTask`, `updateTask`, `deleteTask`
- **Subscriptions**: `onTaskChanged`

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
3. **Use semantic versioning** for schema versions
4. **Keep versioned schemas** for at least 2 major versions
5. **Update frontend gradually** to handle new schema features

## Troubleshooting

### Common Issues

1. **Schema Validation Errors:**
   - Check for syntax errors in GraphQL schema
   - Verify enum values are consistent
   - Ensure all types are properly defined

2. **Breaking Changes:**
   - Review CHANGELOG.md for breaking changes
   - Update frontend queries accordingly
   - Test with staging environment first

3. **Deployment Issues:**
   - Verify schema syntax before deployment
   - Check AppSync console for errors
   - Monitor CloudWatch logs for resolver issues

## Future Considerations

- **Schema Federation**: Consider splitting schema for microservices
- **GraphQL Directives**: Add custom directives for authorization
- **Schema Stitching**: Combine multiple schemas if needed
- **Performance Optimization**: Add field-level caching directives
