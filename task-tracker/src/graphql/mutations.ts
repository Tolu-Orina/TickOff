/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedMutation<InputType, OutputType> = string & {
  __generatedMutationInput: InputType;
  __generatedMutationOutput: OutputType;
};

export const createTickOffTable = /* GraphQL */ `mutation CreateTickOffTable($input: CreateTickOffTableInput!) {
  createTickOffTable(input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateTickOffTableMutationVariables,
  APITypes.CreateTickOffTableMutation
>;
export const updateTickOffTable = /* GraphQL */ `mutation UpdateTickOffTable($input: UpdateTickOffTableInput!) {
  updateTickOffTable(input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateTickOffTableMutationVariables,
  APITypes.UpdateTickOffTableMutation
>;
export const deleteTickOffTable = /* GraphQL */ `mutation DeleteTickOffTable($input: DeleteTickOffTableInput!) {
  deleteTickOffTable(input: $input) {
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
` as GeneratedMutation<
  APITypes.DeleteTickOffTableMutationVariables,
  APITypes.DeleteTickOffTableMutation
>;
export const createUser = /* GraphQL */ `mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    userId
    firstName
    createdAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateUserMutationVariables,
  APITypes.CreateUserMutation
>;
export const createTask = /* GraphQL */ `mutation CreateTask($userId: ID!, $input: CreateTaskInput!) {
  createTask(userId: $userId, input: $input) {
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
` as GeneratedMutation<
  APITypes.CreateTaskMutationVariables,
  APITypes.CreateTaskMutation
>;
export const updateTask = /* GraphQL */ `mutation UpdateTask($userId: ID!, $taskId: ID!, $input: UpdateTaskInput!) {
  updateTask(userId: $userId, taskId: $taskId, input: $input) {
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
` as GeneratedMutation<
  APITypes.UpdateTaskMutationVariables,
  APITypes.UpdateTaskMutation
>;
export const deleteTask = /* GraphQL */ `mutation DeleteTask($userId: ID!, $taskId: ID!) {
  deleteTask(userId: $userId, taskId: $taskId)
}
` as GeneratedMutation<
  APITypes.DeleteTaskMutationVariables,
  APITypes.DeleteTaskMutation
>;
export const moveTask = /* GraphQL */ `mutation MoveTask($userId: ID!, $taskId: ID!, $newStatus: String!) {
  moveTask(userId: $userId, taskId: $taskId, newStatus: $newStatus) {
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
` as GeneratedMutation<
  APITypes.MoveTaskMutationVariables,
  APITypes.MoveTaskMutation
>;
export const updateTaskStatus = /* GraphQL */ `mutation UpdateTaskStatus($userId: ID!, $taskId: ID!, $status: String!) {
  updateTaskStatus(userId: $userId, taskId: $taskId, status: $status) {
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
` as GeneratedMutation<
  APITypes.UpdateTaskStatusMutationVariables,
  APITypes.UpdateTaskStatusMutation
>;
export const updateTaskPriority = /* GraphQL */ `mutation UpdateTaskPriority($userId: ID!, $taskId: ID!, $priority: String!) {
  updateTaskPriority(userId: $userId, taskId: $taskId, priority: $priority) {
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
` as GeneratedMutation<
  APITypes.UpdateTaskPriorityMutationVariables,
  APITypes.UpdateTaskPriorityMutation
>;
export const updateTaskCategory = /* GraphQL */ `mutation UpdateTaskCategory($userId: ID!, $taskId: ID!, $category: String!) {
  updateTaskCategory(userId: $userId, taskId: $taskId, category: $category) {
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
` as GeneratedMutation<
  APITypes.UpdateTaskCategoryMutationVariables,
  APITypes.UpdateTaskCategoryMutation
>;
