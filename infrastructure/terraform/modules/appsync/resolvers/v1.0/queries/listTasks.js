import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { userId, status, category, priority, limit, nextToken } = ctx.args;
  
  let filterExpression = '';
  let expressionValues = {
    ':pk': { S: `USER#${userId}` },
    ':sk': { S: 'TASK#' }
  };
  
  // Add filters if provided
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
      expression: filterExpression.substring(5), // Remove leading ' AND '
      expressionValues
    };
  }
  
  if (limit) {
    request.limit = limit;
  }
  
  if (nextToken) {
    request.nextToken = nextToken;
  }
  
  return request;
}

export function response(ctx) {
  return {
    items: ctx.result.items || [],
    nextToken: ctx.result.nextToken
  };
}
