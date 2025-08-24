// TickOff Resolver - Version 1.1
// This file contains the latest resolver version
// For version history, see v1.0/ and v1.1/ directories

import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { userId, taskId, input } = ctx.args;
  const now = util.time.nowISO8601();
  
  let updateExpression = 'SET updatedAt = :updatedAt';
  let expressionValues = {
    ':updatedAt': { S: now }
  };
  let expressionNames = {};
  
  // Build update expression dynamically
  if (input.title) {
    updateExpression += ', title = :title';
    expressionValues[':title'] = { S: input.title };
  }
  
  if (input.description !== undefined) {
    updateExpression += ', description = :description';
    expressionValues[':description'] = { S: input.description };
  }
  
  if (input.dueDate !== undefined) {
    updateExpression += ', dueDate = :dueDate';
    expressionValues[':dueDate'] = { S: input.dueDate };
  }
  
  if (input.category) {
    updateExpression += ', category = :category';
    expressionValues[':category'] = { S: input.category };
  }
  
  if (input.status) {
    updateExpression += ', #status = :status';
    expressionValues[':status'] = { S: input.status };
    expressionNames['#status'] = 'status';
  }
  
  if (input.priority) {
    updateExpression += ', priority = :priority';
    expressionValues[':priority'] = { S: input.priority };
  }
  
  // Handle tags field
  if (input.tags !== undefined) {
    if (input.tags && input.tags.length > 0) {
      updateExpression += ', tags = :tags';
      expressionValues[':tags'] = { L: input.tags.map(tag => ({ S: tag })) };
    } else {
      updateExpression += ', tags = :emptyTags';
      expressionValues[':emptyTags'] = { L: [] };
    }
  }
  
  return {
    operation: 'UpdateItem',
    key: {
      pk: { S: `USER#${userId}` },
      sk: { S: `TASK#${taskId}` }
    },
    update: {
      expression: updateExpression,
      expressionNames,
      expressionValues
    }
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  return ctx.result;
}
