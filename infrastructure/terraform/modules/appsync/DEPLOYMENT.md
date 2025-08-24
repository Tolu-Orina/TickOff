# TickOff Backend Deployment Guide (MVP)

## 🚀 **Quick Start - AppSync Console Deployment**

### **Step 1: Create AppSync API**
1. Go to [AWS AppSync Console](https://console.aws.amazon.com/appsync/)
2. Click **"Create API"** → **"Build from scratch"**
3. Name: `TickOffAPI` → Click **"Create"**

### **Step 2: Deploy GraphQL Schema**
1. Go to **Schema** tab
2. Replace default schema with content from `schema/schema.graphql`
3. Click **Save**

### **Step 3: Create DynamoDB Table**
1. Go to [DynamoDB Console](https://console.aws.amazon.com/dynamodb/)
2. **Table name**: `TickOffTasks`
3. **Partition key**: `pk` (String)
4. **Sort key**: `sk` (String)
5. Click **Create table**

### **Step 4: Create Data Source**
1. Go to **Data Sources** tab in AppSync
2. Click **"Create data source"**
3. **Name**: `TickOffTableDS`
4. **Type**: Amazon DynamoDB table
5. **Table**: Select `TickOffTasks`
6. Click **Create**

### **Step 5: Set Authorization**
1. Go to **Settings** tab
2. **Default authorization mode**: `API Key`
3. Click **Save**

### **Step 6: Create Essential JavaScript Resolvers**

#### **MVP Resolvers (APPSYNC_JS Runtime)**

| Field | Type | File | Purpose |
|-------|------|------|---------|
| `createTask` | Mutation | `resolvers/mutations/createTask.js` | Create new task |
| `listTasks` | Query | `resolvers/queries/listTasks.js` | List user's tasks |
| `updateTask` | Mutation | `resolvers/mutations/updateTask.js` | Update existing task |
| `deleteTask` | Mutation | `resolvers/mutations/deleteTask.js` | Delete task |
| `getTask` | Query | `resolvers/queries/getTask.js` | Get single task |

#### **How to Create Each Resolver:**

1. **Go to Schema tab** in AppSync console
2. **Find the field** (e.g., `createTask` under `Mutation`)
3. **Click Attach**
4. **Data Source**: Select `TickOffTableDS`
5. **Runtime**: Choose **APPSYNC_JS**
6. **Request Handler**: Copy from the corresponding `.js` file
7. **Response Handler**: Copy from the corresponding `.js` file
8. **Click Save**

### **Step 7: Get API Details**
1. **Settings** tab → Copy **GraphQL endpoint URL**
2. **API Keys** tab → Copy **API Key**

### **Step 8: Update Frontend**
Update `task-tracker/src/lib/aws-exports.ts`:

```typescript
const awsmobile = {
  Auth: {
    Cognito: {
      userPoolId: 'us-east-1_zgDJUTaz0',
      userPoolClientId: '33r43hsd8mnieaq6od54l42u8r',
      region: 'us-east-1',
    },
  },
  API: {
    GraphQL: {
      endpoint: 'YOUR_APPSYNC_ENDPOINT_URL',
      region: 'us-east-1',
      defaultAuthMode: 'apiKey',
      apiKey: 'YOUR_API_KEY',
    },
  },
};
```

### **Step 9: Generate Frontend Code**
```bash
cd task-tracker
npx amplify codegen
```

### **Step 10: Update Frontend API**
1. ✅ **GraphQL operations generated** - `npx amplify codegen` has created all necessary files
2. ✅ **API service updated** - `src/lib/api/tasks.ts` now uses generated operations
3. ✅ **Type safety implemented** - All operations use proper TypeScript types
4. ✅ **Dummy data removed** - All components now use real API calls
5. ✅ **Amplify configuration** - Properly configured with API Key authentication
6. ✅ **Error handling** - Comprehensive error handling and loading states
7. ✅ **Hydration fixes** - Resolved SSR/client hydration mismatches
8. ✅ **Ready for testing** - Frontend can now connect to AppSync backend

**Note**: Real-time subscriptions are temporarily disabled until the schema is updated with the correct subscription types.

## 🔧 **Testing**

### **Test in AppSync Console**
Go to **Queries** tab and test:

#### **1. Create Task**
```graphql
mutation CreateTask {
  createTask(
    userId: "test-user"
    input: {
      title: "Test Task"
      description: "Test Description"
      status: "TODO"
      priority: "HIGH"
      category: "WORK"
    }
  ) {
    taskId
    title
    status
  }
}
```

#### **2. List Tasks**
```graphql
query ListTasks {
  listTasks(userId: "test-user") {
    items {
      taskId
      title
      status
    }
  }
}
```

#### **3. Get Single Task**
```graphql
query GetTask {
  getTask(
    userId: "test-user"
    taskId: "your-actual-task-id"
  ) {
    taskId
    title
    description
    status
    priority
    category
    createdAt
    updatedAt
  }
}
```

#### **4. Update Task**
```graphql
mutation UpdateTask {
  updateTask(
    userId: "test-user"
    taskId: "your-actual-task-id"
    input: {
      status: "IN_PROGRESS"
      title: "Updated Task Title"
    }
  ) {
    taskId
    title
    status
    updatedAt
  }
}
```

#### **5. Delete Task**
```graphql
mutation DeleteTask {
  deleteTask(
    userId: "test-user"
    taskId: "your-actual-task-id"
  )
}
```

**Note**: 
- Use string values (`"TODO"`, `"HIGH"`, `"WORK"`) instead of enum values, even though the schema defines enums
- Replace `"your-actual-task-id"` with the real taskId from your create/list operations

## 📚 **Documentation**

### **Complete Implementation Guide**
See `docs/AppSync Implementation Guide.md` for:
- ✅ Detailed step-by-step instructions
- ✅ JavaScript resolver patterns
- ✅ DynamoDB configuration
- ✅ Testing and validation
- ✅ Frontend integration
- ✅ Advanced features (future)
- ✅ Troubleshooting guide

### **Resolver Templates**
See `resolvers/README.md` for:
- ✅ Essential JavaScript resolver code (MVP only)
- ✅ Deployment instructions
- ✅ DynamoDB table structure
- ✅ Sample data examples

## 🎯 **MVP Features**

### **✅ What's Included (MVP)**
- Basic task CRUD operations
- Task filtering by status, category, priority
- Pagination support
- Real-time subscriptions
- Type-safe GraphQL operations

### **🚀 Future Iterations**
The following features will be added in future iterations:
- User profile management
- Task statistics and analytics
- Advanced filtering (overdue, due today)
- Batch operations
- Task templates and recurring tasks
- Advanced search and filtering
- Task dependencies and workflows

## 🐛 **Troubleshooting**

### **Common Issues**
1. **"API Key Not Found"**: Check API key in `aws-exports.ts`
2. **"Schema validation failed"**: Check GraphQL schema syntax
3. **"Resolver not found"**: Ensure all resolvers are attached
4. **"DynamoDB access denied"**: Check IAM permissions
5. **"WrongType validation error"**: Use string values for enums (e.g., `"TODO"` not `TODO`)
6. **"Invalid UpdateExpression"**: Reserved keywords like `status` need expression names

### **IAM Permissions Needed**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "dynamodb:GetItem",
        "dynamodb:PutItem",
        "dynamodb:UpdateItem",
        "dynamodb:DeleteItem",
        "dynamodb:Query",
        "dynamodb:Scan"
      ],
      "Resource": [
        "arn:aws:dynamodb:*:*:table/TickOffTasks",
        "arn:aws:dynamodb:*:*:table/TickOffTasks/index/*"
      ]
    }
  ]
}
```

## ✅ **Success Checklist**

- [ ] AppSync API created
- [ ] GraphQL schema deployed (MVP version)
- [ ] DynamoDB table created (no GSI needed)
- [ ] Data source configured
- [ ] API Key authorization set
- [ ] Essential resolvers created (5 total)
- [ ] Frontend `aws-exports.ts` updated
- [ ] `npx amplify codegen` run successfully
- [ ] Frontend API updated with generated operations
- [ ] Test queries working in AppSync console
- [ ] Frontend connecting successfully

## 🎯 **Next Steps**

### **Immediate (MVP)**
1. Deploy and test basic CRUD operations
2. Verify frontend integration
3. Test real-time subscriptions
4. Validate filtering and pagination

### **Future Iterations**
1. Add user profile management
2. Implement task statistics
3. Add advanced filtering (overdue, due today)
4. Create batch operations
5. Add task templates and recurring tasks

## 📖 **Additional Resources**

- [AppSync JavaScript Resolvers](https://docs.aws.amazon.com/appsync/latest/devguide/js-resolver-reference-dynamodb.html)
- [Pipeline Resolvers](https://docs.aws.amazon.com/appsync/latest/devguide/pipeline-resolvers-js.html)
- [Utility Functions](https://docs.aws.amazon.com/appsync/latest/devguide/utility-resolvers.html)
- [Complete Implementation Guide](docs/AppSync%20Implementation%20Guide.md)
