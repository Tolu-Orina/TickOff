# TickOff - Technical Implementation Guide
## Architecture & Implementation Details
*Version 1.0 - August 24, 2025*

---

## 🏗️ **System Architecture**

### **High-Level Overview**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Infrastructure │
│   (Next.js)     │◄──►│   (AppSync)     │◄──►│   (AWS)         │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
    ┌─────────┐            ┌─────────┐            ┌─────────┐
    │ Cognito │            │DynamoDB │            │Amplify  │
    │   Auth  │            │  Table  │            │ Console │
    └─────────┘            └─────────┘            └─────────┘
```

### **Technology Stack**

#### **Frontend**
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3.4
- **Components**: shadcn/ui + Framer Motion
- **State Management**: React Context + Hooks
- **Build Tool**: Next.js built-in bundler

#### **Backend**
- **API**: AWS AppSync GraphQL
- **Database**: Amazon DynamoDB
- **Authentication**: AWS Cognito
- **Runtime**: APPSYNC_JS
- **Deployment**: AWS Amplify Console

---

## 📊 **Data Model**

### **Core Entities**

#### **Task Entity**
```typescript
interface Task {
  taskId: string;               // UUID v4
  userId: string;               // Cognito user ID
  title: string;                // Required
  description?: string;         // Optional
  dueDate?: string;             // ISO 8601
  category?: TaskCategory;      // Enum
  status: TaskStatus;           // Enum (required)
  priority?: TaskPriority;      // Enum
  createdAt: string;            // ISO 8601
  updatedAt: string;            // ISO 8601
}
```

#### **Enums**
```typescript
enum TaskCategory {
  WORK = 'WORK',
  PERSONAL = 'PERSONAL',
  HEALTH = 'HEALTH',
  LEARNING = 'LEARNING',
  FINANCE = 'FINANCE',
  OTHER = 'OTHER'
}

enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE'
}

enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}
```

### **DynamoDB Schema**

#### **Single-Table Design**
```json
{
  "pk": "USER#<userId>",
  "sk": "TASK#<taskId>",
  "taskId": "uuid-v4",
  "userId": "cognito-user-id",
  "title": "Complete project documentation",
  "description": "Write comprehensive docs for the new feature",
  "dueDate": "2025-01-15T00:00:00Z",
  "category": "WORK",
  "status": "TODO",
  "priority": "HIGH",
  "createdAt": "2025-01-10T10:30:00Z",
  "updatedAt": "2025-01-10T10:30:00Z"
}
```

#### **Access Patterns**
1. **Get all tasks for a user**: `pk = USER#<userId>` AND `begins_with(sk, "TASK#")`
2. **Get specific task**: `pk = USER#<userId>` AND `sk = TASK#<taskId>`
3. **Filter by status**: Add filter expression on `status` attribute
4. **Filter by category**: Add filter expression on `category` attribute
5. **Filter by priority**: Add filter expression on `priority` attribute

---

## 🔌 **API Design**

### **GraphQL Schema**

```graphql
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

type TaskConnection {
  items: [Task!]!
  nextToken: String
}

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

schema {
  query: Query
  mutation: Mutation
  subscription: Subscription
}
```

### **Key Operations**

#### **Queries**
- `getTask(userId, taskId)`: Retrieve a specific task
- `listTasks(userId, filters, pagination)`: List tasks with filtering and pagination

#### **Mutations**
- `createTask(userId, input)`: Create a new task
- `updateTask(userId, taskId, input)`: Update an existing task
- `deleteTask(userId, taskId)`: Delete a task

#### **Subscriptions**
- `onTaskChanged(userId)`: Real-time updates for task changes

---

## 🔧 **Resolver Implementation**

### **APPSYNC_JS Runtime**

All resolvers use the APPSYNC_JS runtime for better performance and debugging capabilities.

#### **createTask Resolver**
```javascript
import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { userId, input } = ctx.args;
  const taskId = util.autoId();
  const now = util.time.nowISO8601();
  
  return {
    operation: 'PutItem',
    key: { 
      pk: { S: `USER#${userId}` }, 
      sk: { S: `TASK#${taskId}` } 
    },
    attributeValues: {
      taskId: { S: taskId },
      userId: { S: userId },
      title: { S: input.title },
      ...(input.description && { description: { S: input.description } }),
      ...(input.dueDate && { dueDate: { S: input.dueDate } }),
      ...(input.category && { category: { S: input.category } }),
      status: { S: input.status || 'TODO' },
      ...(input.priority && { priority: { S: input.priority } }),
      createdAt: { S: now },
      updatedAt: { S: now }
    }
  };
}

export function response(ctx) {
  return ctx.result;
}
```

#### **listTasks Resolver**
```javascript
import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { userId, status, category, priority, limit, nextToken } = ctx.args;
  
  let filterExpression = '';
  let expressionValues = { 
    ':pk': { S: `USER#${userId}` }, 
    ':sk': { S: 'TASK#' } 
  };
  
  if (status) {
    filterExpression += ' AND #status = :status';
    expressionValues[':status'] = { S: status };
  }
  if (category) {
    filterExpression += ' AND #category = :category';
    expressionValues[':category'] = { S: category };
  }
  if (priority) {
    filterExpression += ' AND #priority = :priority';
    expressionValues[':priority'] = { S: priority };
  }
  
  const request = {
    operation: 'Query',
    query: { 
      expression: 'pk = :pk AND begins_with(sk, :sk)', 
      expressionValues 
    },
    scanIndexForward: false
  };
  
  if (filterExpression) {
    request.filter = { 
      expression: filterExpression.substring(5), 
      expressionValues 
    };
  }
  if (limit) request.limit = limit;
  if (nextToken) request.nextToken = nextToken;
  
  return request;
}

export function response(ctx) {
  return { 
    items: ctx.result.items || [], 
    nextToken: ctx.result.nextToken 
  };
}
```

---

## 🎨 **Frontend Architecture**

### **Component Structure**
```
src/
├── app/                    # Next.js App Router
│   ├── dashboard/          # Main dashboard page
│   ├── signin/            # Authentication pages
│   ├── signup/
│   └── verify/
├── components/
│   ├── tasks/             # Task-related components
│   │   ├── TaskCard.tsx
│   │   ├── CreateTaskModal.tsx
│   │   ├── TaskFilters.tsx
│   │   └── TaskStats.tsx
│   ├── auth/              # Authentication components
│   │   └── ProtectedRoute.tsx
│   └── ui/                # shadcn/ui components
├── lib/
│   ├── api/               # API services
│   │   └── tasks.ts       # Task API operations
│   └── aws-exports.ts     # AWS configuration
└── providers/             # React context providers
    └── AuthProvider.tsx
```

### **State Management**

#### **Authentication State**
```typescript
interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  error: string | null;
}
```

#### **Task State**
```typescript
interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  filters: TaskFilters;
}
```

### **API Integration**

#### **GraphQL Client Setup**
```typescript
import { generateClient } from 'aws-amplify/api';
import { Amplify } from 'aws-amplify';
import awsconfig from '@/lib/aws-exports';

Amplify.configure(awsconfig);
const client = generateClient();
```

#### **Task Operations**
```typescript
// Create task
export async function addTask(input: CreateTaskInput): Promise<Task> {
  const userId = await getUserId();
  const response = await client.graphql({
    query: mutations.createTask,
    variables: { userId, input },
  });
  return response.data.createTask;
}

// List tasks
export async function fetchTasks(filters: TaskFilters): Promise<TaskConnection> {
  const userId = await getUserId();
  const response = await client.graphql({
    query: queries.listTasks,
    variables: { userId, ...filters },
  });
  return response.data.listTasks;
}
```

---

## 🔐 **Security & Authentication**

### **Authentication Flow**
1. **User Registration**: Email/password via Cognito
2. **Email Verification**: Required before login
3. **Login**: JWT token generation
4. **Session Management**: Automatic token refresh
5. **Route Protection**: Guarded routes for authenticated users

### **Authorization**
- **User Isolation**: All operations scoped to `userId`
- **API Key**: Required for AppSync access
- **CORS**: Configured for web application
- **Input Validation**: GraphQL schema validation

### **Data Security**
- **Encryption**: DynamoDB encryption at rest
- **Transit**: HTTPS/TLS for all communications
- **Access Control**: IAM roles and policies
- **Audit Logging**: CloudTrail for API access

---

## 📱 **User Experience**

### **Responsive Design**
- **Mobile-First**: Optimized for mobile devices
- **Breakpoints**: Tailwind CSS responsive utilities
- **Touch-Friendly**: Large touch targets and gestures
- **Progressive Enhancement**: Works without JavaScript

### **Performance Optimization**
- **Code Splitting**: Next.js automatic code splitting
- **Image Optimization**: Next.js Image component
- **Caching**: Static generation and ISR
- **Bundle Optimization**: Tree shaking and minification

### **Accessibility**
- **WCAG 2.1 AA**: Compliance with accessibility standards
- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: Proper ARIA labels and roles
- **Color Contrast**: High contrast ratios

---

## 🚀 **Deployment & DevOps**

### **Build Process**
```yaml
# amplify.yml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files: ['**/*']
  environment:
    nodejs: "20"
```

### **Environment Management**
- **Development**: Local development with hot reload
- **Staging**: Amplify Console preview deployments
- **Production**: Amplify Console main branch deployment

### **Monitoring & Logging**
- **Error Tracking**: Console errors and API failures
- **Performance**: Core Web Vitals monitoring
- **Analytics**: User interaction tracking
- **Alerts**: Automated error notifications

---

## 🔄 **Future Enhancements**

### **Version 1.1 (Planned)**
- **Real-time Notifications**: Push notifications for due dates
- **Data Export**: CSV/PDF export functionality
- **Advanced Filtering**: Date range and custom filters
- **Bulk Operations**: Select multiple tasks for batch actions

### **Version 1.2 (Planned)**
- **Mobile App**: React Native companion app
- **Offline Support**: Service worker for offline functionality
- **Data Analytics**: Task completion insights and trends
- **Integration**: Calendar and email integrations

### **Technical Debt**
- **Testing**: Unit and integration tests
- **Documentation**: API documentation and guides
- **Performance**: Bundle size optimization
- **Security**: Security audit and penetration testing

---

*Last Updated: August 24, 2025*
*Version: 1.0*
