import { util } from '@aws-appsync/utils';

const pk = (userId) => `USER#${userId}`;
const sk = (taskId) => `TASK#${taskId}`;

export function request(ctx) {
  const { userId, taskId } = ctx.args;
  
  return {
    operation: 'DeleteItem',
    key: {
      pk: { S: `USER#${userId}` },
      sk: { S: `TASK#${taskId}` }
    }
  };
}

export function response(ctx) {
  return true;
}
