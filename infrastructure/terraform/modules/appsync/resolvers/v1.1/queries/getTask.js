import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { userId, taskId } = ctx.args;
  
  return {
    operation: 'GetItem',
    key: {
      pk: { S: `USER#${userId}` },
      sk: { S: `TASK#${taskId}` }
    }
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  return ctx.result;
}
