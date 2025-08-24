/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.

export type CreateTickOffTableInput = {
  pk: string,
  sk: string,
  // User fields
  userId?: string | null,
  firstName?: string | null,
  createdAt?: string | null,
  // Task fields
  taskId?: string | null,
  title?: string | null,
  description?: string | null,
  dueDate?: string | null,
  category?: string | null,
  status?: string | null,
  priority?: string | null,
  updatedAt?: string | null,
};

export type TickOffTable = {
  __typename: "TickOffTable",
  pk: string,
  sk: string,
  // User fields (when PK=SK=USER#<userId>)
  userId?: string | null,
  firstName?: string | null,
  createdAt?: string | null,
  // Task fields (when SK=TASK#<taskId>)
  taskId?: string | null,
  title?: string | null,
  description?: string | null,
  dueDate?: string | null,
  category?: string | null,
  status?: string | null,
  priority?: string | null,
  updatedAt?: string | null,
};

export type UpdateTickOffTableInput = {
  pk: string,
  sk: string,
  // User fields
  firstName?: string | null,
  // Task fields
  title?: string | null,
  description?: string | null,
  dueDate?: string | null,
  category?: string | null,
  status?: string | null,
  priority?: string | null,
  updatedAt?: string | null,
};

export type DeleteTickOffTableInput = {
  pk: string,
  sk: string,
};

export type CreateUserInput = {
  firstName: string,
};

export type User = {
  __typename: "User",
  userId: string,
  firstName: string,
  createdAt: string,
};

export type CreateTaskInput = {
  title: string,
  description?: string | null,
  dueDate?: string | null,
  category?: string | null,
  status?: string | null,
  priority?: string | null,
};

export type Task = {
  __typename: "Task",
  taskId: string,
  userId: string,
  title: string,
  description?: string | null,
  dueDate?: string | null,
  category?: string | null,
  status: string,
  priority?: string | null,
  createdAt: string,
  updatedAt: string,
};

export type UpdateTaskInput = {
  title?: string | null,
  description?: string | null,
  dueDate?: string | null,
  category?: string | null,
  status?: string | null,
  priority?: string | null,
};

export type TableTickOffTableFilterInput = {
  pk?: TableStringFilterInput | null,
  sk?: TableStringFilterInput | null,
};

export type TableStringFilterInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  attributeExists?: boolean | null,
  size?: ModelSizeInput | null,
};

export type ModelSizeInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
};

export type TickOffTableConnection = {
  __typename: "TickOffTableConnection",
  items?:  Array<TickOffTable | null > | null,
  nextToken?: string | null,
};

export type TaskConnection = {
  __typename: "TaskConnection",
  items:  Array<Task >,
  nextToken?: string | null,
};

export type TaskStats = {
  __typename: "TaskStats",
  total: number,
  completed: number,
  inProgress: number,
  todo: number,
  overdue: number,
  dueToday: number,
  highPriority: number,
  mediumPriority: number,
  lowPriority: number,
};

export type CreateTickOffTableMutationVariables = {
  input: CreateTickOffTableInput,
};

export type CreateTickOffTableMutation = {
  // Base DynamoDB operations
  createTickOffTable?:  {
    __typename: "TickOffTable",
    pk: string,
    sk: string,
    // User fields (when PK=SK=USER#<userId>)
    userId?: string | null,
    firstName?: string | null,
    createdAt?: string | null,
    // Task fields (when SK=TASK#<taskId>)
    taskId?: string | null,
    title?: string | null,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status?: string | null,
    priority?: string | null,
    updatedAt?: string | null,
  } | null,
};

export type UpdateTickOffTableMutationVariables = {
  input: UpdateTickOffTableInput,
};

export type UpdateTickOffTableMutation = {
  updateTickOffTable?:  {
    __typename: "TickOffTable",
    pk: string,
    sk: string,
    // User fields (when PK=SK=USER#<userId>)
    userId?: string | null,
    firstName?: string | null,
    createdAt?: string | null,
    // Task fields (when SK=TASK#<taskId>)
    taskId?: string | null,
    title?: string | null,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status?: string | null,
    priority?: string | null,
    updatedAt?: string | null,
  } | null,
};

export type DeleteTickOffTableMutationVariables = {
  input: DeleteTickOffTableInput,
};

export type DeleteTickOffTableMutation = {
  deleteTickOffTable?:  {
    __typename: "TickOffTable",
    pk: string,
    sk: string,
    // User fields (when PK=SK=USER#<userId>)
    userId?: string | null,
    firstName?: string | null,
    createdAt?: string | null,
    // Task fields (when SK=TASK#<taskId>)
    taskId?: string | null,
    title?: string | null,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status?: string | null,
    priority?: string | null,
    updatedAt?: string | null,
  } | null,
};

export type CreateUserMutationVariables = {
  input: CreateUserInput,
};

export type CreateUserMutation = {
  // User management
  createUser?:  {
    __typename: "User",
    userId: string,
    firstName: string,
    createdAt: string,
  } | null,
};

export type CreateTaskMutationVariables = {
  userId: string,
  input: CreateTaskInput,
};

export type CreateTaskMutation = {
  // Task management
  createTask?:  {
    __typename: "Task",
    taskId: string,
    userId: string,
    title: string,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status: string,
    priority?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateTaskMutationVariables = {
  userId: string,
  taskId: string,
  input: UpdateTaskInput,
};

export type UpdateTaskMutation = {
  updateTask?:  {
    __typename: "Task",
    taskId: string,
    userId: string,
    title: string,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status: string,
    priority?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteTaskMutationVariables = {
  userId: string,
  taskId: string,
};

export type DeleteTaskMutation = {
  deleteTask?: boolean | null,
};

export type MoveTaskMutationVariables = {
  userId: string,
  taskId: string,
  newStatus: string,
};

export type MoveTaskMutation = {
  // Task status operations
  moveTask?:  {
    __typename: "Task",
    taskId: string,
    userId: string,
    title: string,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status: string,
    priority?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateTaskStatusMutationVariables = {
  userId: string,
  taskId: string,
  status: string,
};

export type UpdateTaskStatusMutation = {
  updateTaskStatus?:  {
    __typename: "Task",
    taskId: string,
    userId: string,
    title: string,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status: string,
    priority?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateTaskPriorityMutationVariables = {
  userId: string,
  taskId: string,
  priority: string,
};

export type UpdateTaskPriorityMutation = {
  updateTaskPriority?:  {
    __typename: "Task",
    taskId: string,
    userId: string,
    title: string,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status: string,
    priority?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateTaskCategoryMutationVariables = {
  userId: string,
  taskId: string,
  category: string,
};

export type UpdateTaskCategoryMutation = {
  updateTaskCategory?:  {
    __typename: "Task",
    taskId: string,
    userId: string,
    title: string,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status: string,
    priority?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type GetTickOffTableQueryVariables = {
  pk: string,
  sk: string,
};

export type GetTickOffTableQuery = {
  // Base DynamoDB operations
  getTickOffTable?:  {
    __typename: "TickOffTable",
    pk: string,
    sk: string,
    // User fields (when PK=SK=USER#<userId>)
    userId?: string | null,
    firstName?: string | null,
    createdAt?: string | null,
    // Task fields (when SK=TASK#<taskId>)
    taskId?: string | null,
    title?: string | null,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status?: string | null,
    priority?: string | null,
    updatedAt?: string | null,
  } | null,
};

export type ListTickOffTablesQueryVariables = {
  filter?: TableTickOffTableFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListTickOffTablesQuery = {
  listTickOffTables?:  {
    __typename: "TickOffTableConnection",
    items?:  Array< {
      __typename: "TickOffTable",
      pk: string,
      sk: string,
      // User fields (when PK=SK=USER#<userId>)
      userId?: string | null,
      firstName?: string | null,
      createdAt?: string | null,
      // Task fields (when SK=TASK#<taskId>)
      taskId?: string | null,
      title?: string | null,
      description?: string | null,
      dueDate?: string | null,
      category?: string | null,
      status?: string | null,
      priority?: string | null,
      updatedAt?: string | null,
    } | null > | null,
    nextToken?: string | null,
  } | null,
};

export type GetUserQueryVariables = {
  userId: string,
};

export type GetUserQuery = {
  // User queries
  getUser?:  {
    __typename: "User",
    userId: string,
    firstName: string,
    createdAt: string,
  } | null,
};

export type GetTaskQueryVariables = {
  userId: string,
  taskId: string,
};

export type GetTaskQuery = {
  // Task queries
  getTask?:  {
    __typename: "Task",
    taskId: string,
    userId: string,
    title: string,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status: string,
    priority?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListTasksQueryVariables = {
  userId: string,
  status?: string | null,
  category?: string | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListTasksQuery = {
  listTasks?:  {
    __typename: "TaskConnection",
    items:  Array< {
      __typename: "Task",
      taskId: string,
      userId: string,
      title: string,
      description?: string | null,
      dueDate?: string | null,
      category?: string | null,
      status: string,
      priority?: string | null,
      createdAt: string,
      updatedAt: string,
    } >,
    nextToken?: string | null,
  } | null,
};

export type GetTasksByStatusQueryVariables = {
  userId: string,
  status: string,
  limit?: number | null,
  nextToken?: string | null,
};

export type GetTasksByStatusQuery = {
  // Task filtering and search
  getTasksByStatus?:  {
    __typename: "TaskConnection",
    items:  Array< {
      __typename: "Task",
      taskId: string,
      userId: string,
      title: string,
      description?: string | null,
      dueDate?: string | null,
      category?: string | null,
      status: string,
      priority?: string | null,
      createdAt: string,
      updatedAt: string,
    } >,
    nextToken?: string | null,
  } | null,
};

export type GetTasksByCategoryQueryVariables = {
  userId: string,
  category: string,
  limit?: number | null,
  nextToken?: string | null,
};

export type GetTasksByCategoryQuery = {
  getTasksByCategory?:  {
    __typename: "TaskConnection",
    items:  Array< {
      __typename: "Task",
      taskId: string,
      userId: string,
      title: string,
      description?: string | null,
      dueDate?: string | null,
      category?: string | null,
      status: string,
      priority?: string | null,
      createdAt: string,
      updatedAt: string,
    } >,
    nextToken?: string | null,
  } | null,
};

export type GetTasksByPriorityQueryVariables = {
  userId: string,
  priority: string,
  limit?: number | null,
  nextToken?: string | null,
};

export type GetTasksByPriorityQuery = {
  getTasksByPriority?:  {
    __typename: "TaskConnection",
    items:  Array< {
      __typename: "Task",
      taskId: string,
      userId: string,
      title: string,
      description?: string | null,
      dueDate?: string | null,
      category?: string | null,
      status: string,
      priority?: string | null,
      createdAt: string,
      updatedAt: string,
    } >,
    nextToken?: string | null,
  } | null,
};

export type GetOverdueTasksQueryVariables = {
  userId: string,
  limit?: number | null,
  nextToken?: string | null,
};

export type GetOverdueTasksQuery = {
  getOverdueTasks?:  {
    __typename: "TaskConnection",
    items:  Array< {
      __typename: "Task",
      taskId: string,
      userId: string,
      title: string,
      description?: string | null,
      dueDate?: string | null,
      category?: string | null,
      status: string,
      priority?: string | null,
      createdAt: string,
      updatedAt: string,
    } >,
    nextToken?: string | null,
  } | null,
};

export type GetTasksDueTodayQueryVariables = {
  userId: string,
  limit?: number | null,
  nextToken?: string | null,
};

export type GetTasksDueTodayQuery = {
  getTasksDueToday?:  {
    __typename: "TaskConnection",
    items:  Array< {
      __typename: "Task",
      taskId: string,
      userId: string,
      title: string,
      description?: string | null,
      dueDate?: string | null,
      category?: string | null,
      status: string,
      priority?: string | null,
      createdAt: string,
      updatedAt: string,
    } >,
    nextToken?: string | null,
  } | null,
};

export type GetTaskStatsQueryVariables = {
  userId: string,
};

export type GetTaskStatsQuery = {
  // Task statistics
  getTaskStats?:  {
    __typename: "TaskStats",
    total: number,
    completed: number,
    inProgress: number,
    todo: number,
    overdue: number,
    dueToday: number,
    highPriority: number,
    mediumPriority: number,
    lowPriority: number,
  } | null,
};

export type OnCreateTickOffTableSubscriptionVariables = {
  pk?: string | null,
  sk?: string | null,
};

export type OnCreateTickOffTableSubscription = {
  onCreateTickOffTable?:  {
    __typename: "TickOffTable",
    pk: string,
    sk: string,
    // User fields (when PK=SK=USER#<userId>)
    userId?: string | null,
    firstName?: string | null,
    createdAt?: string | null,
    // Task fields (when SK=TASK#<taskId>)
    taskId?: string | null,
    title?: string | null,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status?: string | null,
    priority?: string | null,
    updatedAt?: string | null,
  } | null,
};

export type OnUpdateTickOffTableSubscriptionVariables = {
  pk?: string | null,
  sk?: string | null,
};

export type OnUpdateTickOffTableSubscription = {
  onUpdateTickOffTable?:  {
    __typename: "TickOffTable",
    pk: string,
    sk: string,
    // User fields (when PK=SK=USER#<userId>)
    userId?: string | null,
    firstName?: string | null,
    createdAt?: string | null,
    // Task fields (when SK=TASK#<taskId>)
    taskId?: string | null,
    title?: string | null,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status?: string | null,
    priority?: string | null,
    updatedAt?: string | null,
  } | null,
};

export type OnDeleteTickOffTableSubscriptionVariables = {
  pk?: string | null,
  sk?: string | null,
};

export type OnDeleteTickOffTableSubscription = {
  onDeleteTickOffTable?:  {
    __typename: "TickOffTable",
    pk: string,
    sk: string,
    // User fields (when PK=SK=USER#<userId>)
    userId?: string | null,
    firstName?: string | null,
    createdAt?: string | null,
    // Task fields (when SK=TASK#<taskId>)
    taskId?: string | null,
    title?: string | null,
    description?: string | null,
    dueDate?: string | null,
    category?: string | null,
    status?: string | null,
    priority?: string | null,
    updatedAt?: string | null,
  } | null,
};
