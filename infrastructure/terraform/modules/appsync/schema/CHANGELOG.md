# TickOff GraphQL Schema Changelog

This document tracks changes to the GraphQL schema across different versions.

## Version 1.1 (Current)

### New Features
- **Tags Support**: Added `tags: [String]` field to Task type for better organization
- **Advanced Filtering**: Introduced `TaskFilterInput` for complex query filtering
- **Enhanced Query**: Updated `listTasks` to use filter input instead of individual parameters

### Changes
- **Task Type**: Added optional `tags` field
- **TaskInput**: Added optional `tags` field for task creation
- **TaskUpdateInput**: Added optional `tags` field for task updates
- **listTasks Query**: Replaced individual filter parameters with `TaskFilterInput`

### Breaking Changes
- `listTasks` query signature changed from individual parameters to filter object
- Existing clients need to update their queries to use the new filter structure

### Migration Notes
- Existing tasks will have `null` tags field
- Backward compatibility maintained for basic task operations
- Frontend needs to be updated to handle new filter structure

## Version 1.0 (Initial Release)

### Features
- Basic task management (CRUD operations)
- Task categorization (WORK, PERSONAL, HEALTH, LEARNING, FINANCE, OTHER)
- Task status tracking (TODO, IN_PROGRESS, DONE)
- Priority levels (LOW, MEDIUM, HIGH)
- Real-time subscriptions for task changes
- Basic filtering by status, category, and priority

### Schema Structure
- Task type with core fields (title, description, dueDate, category, status, priority)
- TaskConnection for pagination support
- Input types for create and update operations
- Query and mutation operations for task management
- Subscription for real-time updates

---

## Schema Files

- `schema.graphql` - Current/latest schema version
- `schema-v1.1.graphql` - Version 1.1 schema
- `schema-v1.0.graphql` - Version 1.0 schema (original)

## Deployment Notes

When deploying schema changes:
1. Deploy the new schema version
2. Update resolvers if needed
3. Test backward compatibility
4. Update frontend to use new schema
5. Monitor for any breaking changes

## Future Considerations

- Consider adding task templates
- Support for task dependencies
- Enhanced search capabilities
- Bulk operations support
- Task analytics and reporting
