# TickOff - Deployment Guide
## Complete Deployment Instructions
*Version 1.0 - August 24, 2025*

---

## 🚀 **Quick Start**

This guide covers the complete deployment process for TickOff, from backend setup to frontend deployment.

---

## 📋 **Prerequisites**

- **Node.js**: Version 20.0.0 or higher
- **npm**: Version 9.0.0 or higher
- **AWS Account**: With appropriate permissions for Amplify, AppSync, DynamoDB, and Cognito
- **Git Repository**: For version control and deployment

---

## 🏗️ **Backend Deployment**

### **Step 1: Create DynamoDB Table**

1. **Go to AWS DynamoDB Console**
2. **Create Table**
   - **Table name**: `TaskTracker`
   - **Partition key**: `pk` (String)
   - **Sort key**: `sk` (String)
   - **Capacity**: On-demand (recommended for MVP)

### **Step 2: Deploy AppSync API**

1. **Go to AWS AppSync Console**
2. **Create API**
   - **API name**: `TaskTrackerAPI`
   - **Authentication type**: API Key
   - **API Key**: Auto-generated

3. **Upload Schema**
   ```graphql
   # Copy from: backend/schema/schema.graphql
   scalar AWSDateTime

   enum TaskCategory { WORK, PERSONAL, HEALTH, LEARNING, FINANCE, OTHER }
   enum TaskStatus { TODO, IN_PROGRESS, DONE }
   enum TaskPriority { LOW, MEDIUM, HIGH }

   type Task {
     taskId: ID!
     userId: ID!
     title: String!
     description: String
     dueDate: AWSDateTime
     category: TaskCategory
     status: TaskStatus!
     priority: TaskPriority
     createdAt: AWSDateTime!
     updatedAt: AWSDateTime!
   }

   type TaskConnection { items: [Task!]! nextToken: String }

   input TaskInput {
     title: String!
     description: String
     dueDate: AWSDateTime
     category: TaskCategory
     status: TaskStatus
     priority: TaskPriority
   }

   input TaskUpdateInput {
     title: String
     description: String
     dueDate: AWSDateTime
     category: TaskCategory
     status: TaskStatus
     priority: TaskPriority
   }

   type Query {
     getTask(userId: ID!, taskId: ID!): Task
     listTasks(
       userId: ID!
       status: TaskStatus
       category: TaskCategory
       priority: TaskPriority
       limit: Int
       nextToken: String
     ): TaskConnection
   }

   type Mutation {
     createTask(userId: ID!, input: TaskInput!): Task
     updateTask(userId: ID!, taskId: ID!, input: TaskUpdateInput!): Task
     deleteTask(userId: ID!, taskId: ID!): Boolean
   }

   type Subscription {
     onTaskChanged(userId: ID!): Task
       @aws_subscribe(mutations: ["createTask", "updateTask", "deleteTask"])
   }

   schema { query: Query mutation: Mutation subscription: Subscription }
   ```

4. **Configure Resolvers**
   - **Runtime**: APPSYNC_JS
   - **Data source**: DynamoDB table created in Step 1
   - **Resolvers to configure**:
     - `createTask` (Mutation)
     - `listTasks` (Query)
     - `updateTask` (Mutation)
     - `deleteTask` (Mutation)
     - `getTask` (Query)

### **Step 3: Configure Resolvers**

#### **createTask Resolver**
```javascript
// Copy from: backend/resolvers/mutations/createTask.js
import { util } from '@aws-appsync/utils';
export function request(ctx) {
  const { userId, input } = ctx.args;
  const taskId = util.autoId();
  const now = util.time.nowISO8601();
  return {
    operation: 'PutItem',
    key: { pk: { S: `USER#${userId}` }, sk: { S: `TASK#${taskId}` } },
    attributeValues: {
      taskId: { S: taskId }, userId: { S: userId }, title: { S: input.title },
      ...(input.description && { description: { S: input.description } }),
      ...(input.dueDate && { dueDate: { S: input.dueDate } }),
      ...(input.category && { category: { S: input.category } }),
      status: { S: input.status || 'TODO' },
      ...(input.priority && { priority: { S: input.priority } }),
      createdAt: { S: now }, updatedAt: { S: now }
    }
  };
}
export function response(ctx) { return ctx.result; }
```

#### **listTasks Resolver**
```javascript
// Copy from: backend/resolvers/queries/listTasks.js
import { util } from '@aws-appsync/utils';
export function request(ctx) {
  const { userId, status, category, priority, limit, nextToken } = ctx.args;
  let filterExpression = '';
  let expressionValues = { ':pk': { S: `USER#${userId}` }, ':sk': { S: 'TASK#' } };
  if (status) { filterExpression += ' AND #status = :status'; expressionValues[':status'] = { S: status }; }
  if (category) { filterExpression += ' AND #category = :category'; expressionValues[':category'] = { S: category }; }
  if (priority) { filterExpression += ' AND #priority = :priority'; expressionValues[':priority'] = { S: priority }; }
  const request = {
    operation: 'Query',
    query: { expression: 'pk = :pk AND begins_with(sk, :sk)', expressionValues },
    scanIndexForward: false
  };
  if (filterExpression) { request.filter = { expression: filterExpression.substring(5), expressionValues }; }
  if (limit) { request.limit = limit; }
  if (nextToken) { request.nextToken = nextToken; }
  return request;
}
export function response(ctx) { return { items: ctx.result.items || [], nextToken: ctx.result.nextToken }; }
```

#### **updateTask Resolver**
```javascript
// Copy from: backend/resolvers/mutations/updateTask.js
import { util } from '@aws-appsync/utils';
export function request(ctx) {
  const { userId, taskId, input } = ctx.args;
  const now = util.time.nowISO8601();
  let updateExpression = 'SET updatedAt = :updatedAt';
  let expressionValues = { ':updatedAt': { S: now } };
  let expressionNames = {};
  if (input.title) { updateExpression += ', title = :title'; expressionValues[':title'] = { S: input.title }; }
  if (input.description !== undefined) { updateExpression += ', description = :description'; expressionValues[':description'] = { S: input.description }; }
  if (input.dueDate !== undefined) { updateExpression += ', dueDate = :dueDate'; expressionValues[':dueDate'] = { S: input.dueDate }; }
  if (input.category) { updateExpression += ', category = :category'; expressionValues[':category'] = { S: input.category }; }
  if (input.status) {
    updateExpression += ', #status = :status';
    expressionValues[':status'] = { S: input.status };
    expressionNames['#status'] = 'status';
  }
  if (input.priority) { updateExpression += ', #priority = :priority'; expressionValues[':priority'] = { S: input.priority }; expressionNames['#priority'] = 'priority'; }
  return {
    operation: 'UpdateItem',
    key: { pk: { S: `USER#${userId}` }, sk: { S: `TASK#${taskId}` } },
    update: { expression: updateExpression, expressionNames, expressionValues }
  };
}
export function response(ctx) { if (ctx.error) { util.error(ctx.error.message, ctx.error.type); } return ctx.result; }
```

#### **deleteTask Resolver**
```javascript
// Copy from: backend/resolvers/mutations/deleteTask.js
export function request(ctx) {
  const { userId, taskId } = ctx.args;
  return {
    operation: 'DeleteItem',
    key: { pk: { S: `USER#${userId}` }, sk: { S: `TASK#${taskId}` } }
  };
}
export function response(ctx) { return true; }
```

#### **getTask Resolver**
```javascript
// Copy from: backend/resolvers/queries/getTask.js
import { util } from '@aws-appsync/utils';
export function request(ctx) {
  const { userId, taskId } = ctx.args;
  return {
    operation: 'GetItem',
    key: { pk: { S: `USER#${userId}` }, sk: { S: `TASK#${taskId}` } }
  };
}
export function response(ctx) { if (ctx.error) { util.error(ctx.error.message, ctx.error.type); } return ctx.result; }
```

### **Step 4: Test Backend**

Use the AppSync Console to test your API:

```graphql
# Test createTask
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

# Test listTasks
query ListTasks {
  listTasks(userId: "test-user") {
    items {
      taskId
      title
      status
      priority
      category
      createdAt
    }
    nextToken
  }
}
```

---

## 🎨 **Frontend Deployment**

### **Step 1: Prepare Repository**

1. **Ensure all files are committed**
   ```bash
   git add .
   git commit -m "Version 1.0 ready for deployment"
   git push origin main
   ```

2. **Verify key files exist**:
   - ✅ `amplify.yml` (build configuration)
   - ✅ `package.json` (with Node.js 20+ engines)
   - ✅ `src/lib/aws-exports.ts` (AWS configuration)
   - ✅ `.nvmrc` (Node.js version)

### **Step 2: Configure AWS Amplify Console**

1. **Go to AWS Amplify Console**
2. **Create New App** → **Host web app**
3. **Connect Repository**
   - Choose your Git provider (GitHub, GitLab, etc.)
   - Select your repository
   - Choose the main branch

4. **Configure Build Settings**
   - Amplify will automatically detect the `amplify.yml` file
   - No additional configuration needed

5. **Review and Deploy**
   - Review the build settings
   - Click **Save and deploy**

### **Step 3: Update Frontend Configuration**

1. **Get AppSync Details**
   - Go to your AppSync API
   - Copy the GraphQL endpoint
   - Copy the API key

2. **Update `src/lib/aws-exports.ts`**
   ```typescript
   const awsmobile = {
     API: {
       GraphQL: {
         endpoint: 'https://your-api-id.appsync-api.us-east-1.amazonaws.com/graphql',
         region: 'us-east-1',
         defaultAuthMode: 'apiKey' as const,
         apiKey: 'your-api-key-here',
       },
     },
   };
   export default awsmobile;
   ```

3. **Commit and Push Changes**
   ```bash
   git add .
   git commit -m "Update AWS configuration"
   git push origin main
   ```

### **Step 4: Generate GraphQL Operations**

1. **Install Amplify CLI** (if not already installed)
   ```bash
   npm install -g @aws-amplify/cli
   ```

2. **Configure Amplify**
   ```bash
   amplify configure
   ```

3. **Initialize Amplify in your project**
   ```bash
   amplify init
   ```

4. **Add API**
   ```bash
   amplify add api
   # Choose GraphQL
   # Choose "Use an existing AppSync API"
   # Enter your API details
   ```

5. **Generate Code**
   ```bash
   amplify codegen
   ```

6. **Commit Generated Files**
   ```bash
   git add .
   git commit -m "Add generated GraphQL operations"
   git push origin main
   ```

---

## 🔧 **Environment Configuration**

### **Required Environment Variables**

Create these in Amplify Console → App settings → Environment variables:

```bash
# AppSync Configuration
NEXT_PUBLIC_APPSYNC_ENDPOINT=https://your-api-id.appsync-api.us-east-1.amazonaws.com/graphql
NEXT_PUBLIC_APPSYNC_REGION=us-east-1
NEXT_PUBLIC_APPSYNC_API_KEY=your-api-key

# Optional: Cognito Configuration
NEXT_PUBLIC_COGNITO_REGION=us-east-1
NEXT_PUBLIC_COGNITO_USER_POOL_ID=your-user-pool-id
NEXT_PUBLIC_COGNITO_CLIENT_ID=your-client-id
```

### **Build Configuration**

The `amplify.yml` file handles the build process:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - echo "Installing dependencies..."
        - npm ci
    build:
      commands:
        - echo "Building the application..."
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
  environment:
    nodejs: "20"
```

---

## ✅ **Verification Checklist**

### **Backend Verification**
- [ ] DynamoDB table created and accessible
- [ ] AppSync API deployed and responding
- [ ] All resolvers configured and working
- [ ] Test queries and mutations successful
- [ ] API key generated and copied

### **Frontend Verification**
- [ ] Repository connected to Amplify Console
- [ ] Build process completes successfully
- [ ] Application deploys without errors
- [ ] AWS configuration updated with correct endpoints
- [ ] GraphQL operations generated and imported
- [ ] Application loads and functions correctly

### **Integration Verification**
- [ ] Frontend can connect to AppSync API
- [ ] Tasks can be created, read, updated, and deleted
- [ ] Real-time updates work (if subscriptions enabled)
- [ ] Error handling works correctly
- [ ] Authentication flow works (if using Cognito)

---

## 🚨 **Troubleshooting**

### **Common Issues**

#### **Build Failures**
- **Node.js Version**: Ensure Node.js 20+ is specified in `package.json` and `amplify.yml`
- **Dependencies**: Check that all dependencies are properly installed
- **TypeScript Errors**: Verify all type definitions are correct

#### **API Connection Issues**
- **Endpoint URL**: Verify the AppSync endpoint is correct
- **API Key**: Ensure the API key is valid and not expired
- **CORS**: Check if CORS is properly configured in AppSync

#### **Deployment Issues**
- **Git Repository**: Ensure all changes are pushed to the correct branch
- **Amplify Console**: Check build logs for specific error messages
- **Environment Variables**: Verify all required variables are set

### **Performance Optimization**
- **Bundle Size**: Monitor bundle size and optimize if needed
- **API Calls**: Implement proper caching and error handling
- **CDN**: Consider using CloudFront for static assets

---

## 📞 **Support**

For deployment issues:
1. Check the Amplify Console build logs
2. Verify all configuration files are correct
3. Test the API endpoints manually
4. Review the troubleshooting section above

---

*Last Updated: August 24, 2025*
*Version: 1.0*
