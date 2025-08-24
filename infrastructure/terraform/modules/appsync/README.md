# TickOff Backend Implementation

This guide covers the AWS infrastructure setup for TickOff's backend services.

## 🏗️ Architecture Overview

- **DynamoDB**: Single table for users and tasks (single-table design)
- **AppSync**: GraphQL API with API key authentication
- **AWS Amplify v1**: Frontend integration

## 📊 DynamoDB Table Setup

### Table: `TickOffTable`

**Primary Keys:**
- **PK (Partition Key)**: String
- **SK (Sort Key)**: String

**Key Patterns:**
- **Users**: `PK = "USER#<userId>", SK = "USER#<userId>"`
- **Tasks**: `PK = "USER#<userId>", SK = "TASK#<taskId>"`

**Required Parameters:**
- Table Name: `TickOffTable`
- Billing Mode: `PAY_PER_REQUEST`
- Primary Key: `PK` (String, Partition Key)
- Sort Key: `SK` (String, Range Key)

**Optional (Recommended):**
- Enable Point-in-time recovery: `Yes`
- Enable encryption at rest: `Yes`

## 🔌 AppSync API Setup

### API Configuration
- **API Name**: `TickOffAPI`
- **Authentication Type**: `API Key`
- **API Key Expiration**: `30 days` (for development)

### Data Source
- **Name**: `TickOffTableDS`
- **Type**: `Amazon DynamoDB table`
- **Table**: `TickOffTable` (from above)

## 📝 GraphQL Schema

The schema will support:
- User management (create, get)
- Task CRUD operations
- Filtering and pagination
- Real-time subscriptions (optional)

## 🚀 Next Steps

1. **Create DynamoDB Table** with the parameters above
2. **Create AppSync API** with API key authentication
3. **Attach DynamoDB Data Source** to AppSync
4. **Deploy Custom Schema** - Replace auto-generated schema with `schema/schema.graphql`
5. **Deploy Resolvers** - Add custom resolvers for user and task operations
6. **Test API** - Verify all operations work correctly
7. **Frontend Integration** - Configure Amplify in the Next.js app

## 📁 File Structure

```
backend/
├── README.md                 # This file
├── schema/
│   └── schema.graphql       # GraphQL schema
├── resolvers/
│   ├── mutations/           # Mutation resolvers
│   ├── queries/            # Query resolvers
│   └── subscriptions/      # Subscription resolvers
├── templates/
│   └── cloudformation.yaml # Infrastructure as Code (optional)
└── scripts/
    └── deploy.sh           # Deployment scripts (optional)
```

## 🔧 Implementation Order

1. **DynamoDB Table** (Manual creation)
2. **AppSync API** (Manual creation) 
3. **Data Source** (Connect DynamoDB to AppSync)
4. **Custom Schema** (Replace auto-generated with `schema/schema.graphql`)
5. **Custom Resolvers** (Deploy resolvers from `resolvers/` directory)
6. **API Testing** (Test all operations in AppSync console)
7. **Frontend Integration** (Configure Amplify in Next.js app)

## 📋 Resolver Deployment Checklist

### User Operations
- [ ] `Mutation.createUser` → `resolvers/mutations/createUser.js`
- [ ] `Query.getUser` → `resolvers/queries/getUser.js`

### Task Operations
- [ ] `Mutation.createTask` → `resolvers/mutations/createTask.js`
- [ ] `Mutation.updateTask` → `resolvers/mutations/updateTask.js`
- [ ] `Mutation.deleteTask` → `resolvers/mutations/deleteTask.js`
- [ ] `Query.getTask` → `resolvers/queries/getTask.js`
- [ ] `Query.listTasks` → `resolvers/queries/listTasks.js`

### Task Status Operations
- [ ] `Mutation.moveTask` → `resolvers/mutations/moveTask.js`
- [ ] `Mutation.updateTaskStatus` → `resolvers/mutations/updateTaskStatus.js`
- [ ] `Mutation.updateTaskPriority` → `resolvers/mutations/updateTaskPriority.js`
- [ ] `Mutation.updateTaskCategory` → `resolvers/mutations/updateTaskCategory.js`

### Task Filtering Queries
- [ ] `Query.getTasksByStatus` → `resolvers/queries/getTasksByStatus.js`
- [ ] `Query.getTasksByCategory` → `resolvers/queries/getTasksByCategory.js`
- [ ] `Query.getTasksByPriority` → `resolvers/queries/getTasksByPriority.js`
- [ ] `Query.getOverdueTasks` → `resolvers/queries/getOverdueTasks.js`
- [ ] `Query.getTasksDueToday` → `resolvers/queries/getTasksDueToday.js`

### Task Statistics
- [ ] `Query.getTaskStats` → `resolvers/queries/getTaskStats.js`
