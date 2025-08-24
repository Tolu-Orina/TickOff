/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedQuery<InputType, OutputType> = string & {
  __generatedQueryInput: InputType;
  __generatedQueryOutput: OutputType;
};

export const getTickOffTable = /* GraphQL */ `query GetTickOffTable($pk: String!, $sk: String!) {
  getTickOffTable(pk: $pk, sk: $sk) {
    pk
    sk
    userId
    firstName
    createdAt
    taskId
    title
    description
    dueDate
    category
    status
    priority
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetTickOffTableQueryVariables,
  APITypes.GetTickOffTableQuery
>;
export const listTickOffTables = /* GraphQL */ `query ListTickOffTables(
  $filter: TableTickOffTableFilterInput
  $limit: Int
  $nextToken: String
) {
  listTickOffTables(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      pk
      sk
      userId
      firstName
      createdAt
      taskId
      title
      description
      dueDate
      category
      status
      priority
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListTickOffTablesQueryVariables,
  APITypes.ListTickOffTablesQuery
>;
export const getUser = /* GraphQL */ `query GetUser($userId: ID!) {
  getUser(userId: $userId) {
    userId
    firstName
    createdAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetUserQueryVariables, APITypes.GetUserQuery>;
export const getTask = /* GraphQL */ `query GetTask($userId: ID!, $taskId: ID!) {
  getTask(userId: $userId, taskId: $taskId) {
    taskId
    userId
    title
    description
    dueDate
    category
    status
    priority
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetTaskQueryVariables, APITypes.GetTaskQuery>;
export const listTasks = /* GraphQL */ `query ListTasks(
  $userId: ID!
  $status: String
  $category: String
  $limit: Int
  $nextToken: String
) {
  listTasks(
    userId: $userId
    status: $status
    category: $category
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      taskId
      userId
      title
      description
      dueDate
      category
      status
      priority
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<APITypes.ListTasksQueryVariables, APITypes.ListTasksQuery>;
export const getTasksByStatus = /* GraphQL */ `query GetTasksByStatus(
  $userId: ID!
  $status: String!
  $limit: Int
  $nextToken: String
) {
  getTasksByStatus(
    userId: $userId
    status: $status
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      taskId
      userId
      title
      description
      dueDate
      category
      status
      priority
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetTasksByStatusQueryVariables,
  APITypes.GetTasksByStatusQuery
>;
export const getTasksByCategory = /* GraphQL */ `query GetTasksByCategory(
  $userId: ID!
  $category: String!
  $limit: Int
  $nextToken: String
) {
  getTasksByCategory(
    userId: $userId
    category: $category
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      taskId
      userId
      title
      description
      dueDate
      category
      status
      priority
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetTasksByCategoryQueryVariables,
  APITypes.GetTasksByCategoryQuery
>;
export const getTasksByPriority = /* GraphQL */ `query GetTasksByPriority(
  $userId: ID!
  $priority: String!
  $limit: Int
  $nextToken: String
) {
  getTasksByPriority(
    userId: $userId
    priority: $priority
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      taskId
      userId
      title
      description
      dueDate
      category
      status
      priority
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetTasksByPriorityQueryVariables,
  APITypes.GetTasksByPriorityQuery
>;
export const getOverdueTasks = /* GraphQL */ `query GetOverdueTasks($userId: ID!, $limit: Int, $nextToken: String) {
  getOverdueTasks(userId: $userId, limit: $limit, nextToken: $nextToken) {
    items {
      taskId
      userId
      title
      description
      dueDate
      category
      status
      priority
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetOverdueTasksQueryVariables,
  APITypes.GetOverdueTasksQuery
>;
export const getTasksDueToday = /* GraphQL */ `query GetTasksDueToday($userId: ID!, $limit: Int, $nextToken: String) {
  getTasksDueToday(userId: $userId, limit: $limit, nextToken: $nextToken) {
    items {
      taskId
      userId
      title
      description
      dueDate
      category
      status
      priority
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetTasksDueTodayQueryVariables,
  APITypes.GetTasksDueTodayQuery
>;
export const getTaskStats = /* GraphQL */ `query GetTaskStats($userId: ID!) {
  getTaskStats(userId: $userId) {
    total
    completed
    inProgress
    todo
    overdue
    dueToday
    highPriority
    mediumPriority
    lowPriority
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetTaskStatsQueryVariables,
  APITypes.GetTaskStatsQuery
>;
