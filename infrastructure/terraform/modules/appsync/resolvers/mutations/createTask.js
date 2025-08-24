// TickOff Resolver - Version 1.1
// This file contains the latest resolver version
// For version history, see v1.0/ and v1.1/ directories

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
      ...(input.tags && input.tags.length > 0 && { tags: { L: input.tags.map(tag => ({ S: tag })) } }),
      createdAt: { S: now },
      updatedAt: { S: now }
    }
  };
}

export function response(ctx) {
  return ctx.result;
}
