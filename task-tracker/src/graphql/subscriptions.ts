/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedSubscription<InputType, OutputType> = string & {
  __generatedSubscriptionInput: InputType;
  __generatedSubscriptionOutput: OutputType;
};

export const onCreateTickOffTable = /* GraphQL */ `subscription OnCreateTickOffTable($pk: String, $sk: String) {
  onCreateTickOffTable(pk: $pk, sk: $sk) {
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
` as GeneratedSubscription<
  APITypes.OnCreateTickOffTableSubscriptionVariables,
  APITypes.OnCreateTickOffTableSubscription
>;
export const onUpdateTickOffTable = /* GraphQL */ `subscription OnUpdateTickOffTable($pk: String, $sk: String) {
  onUpdateTickOffTable(pk: $pk, sk: $sk) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateTickOffTableSubscriptionVariables,
  APITypes.OnUpdateTickOffTableSubscription
>;
export const onDeleteTickOffTable = /* GraphQL */ `subscription OnDeleteTickOffTable($pk: String, $sk: String) {
  onDeleteTickOffTable(pk: $pk, sk: $sk) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteTickOffTableSubscriptionVariables,
  APITypes.OnDeleteTickOffTableSubscription
>;
