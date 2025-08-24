// TickOff Resolver - Version 1.1
// This file contains the latest resolver version
// For version history, see v1.0/ and v1.1/ directories

import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { userId, filter, limit, nextToken } = ctx.args;
  
  let filterExpressions = [];
  let expressionNames = {};
  let expressionValues = {
    ':pk': { S: `USER#${userId}` },
    ':sk': { S: 'TASK#' }
  };
  
  // Base query
  let query = {
    operation: 'Query',
    query: {
      expression: 'pk = :pk AND begins_with(sk, :sk)',
      expressionValues
    },
    scanIndexForward: false
  };
  
  // Add filter expressions if filter is provided
  if (filter) {
    // Date range filtering
    if (filter.startDate && filter.endDate) {
      filterExpressions.push('#dueDate BETWEEN :startDate AND :endDate');
      expressionNames['#dueDate'] = 'dueDate';
      expressionValues[':startDate'] = { S: filter.startDate };
      expressionValues[':endDate'] = { S: filter.endDate };
    } else if (filter.startDate) {
      filterExpressions.push('#dueDate >= :startDate');
      expressionNames['#dueDate'] = 'dueDate';
      expressionValues[':startDate'] = { S: filter.startDate };
    } else if (filter.endDate) {
      filterExpressions.push('#dueDate <= :endDate');
      expressionNames['#dueDate'] = 'dueDate';
      expressionValues[':endDate'] = { S: filter.endDate };
    }
    
    // Tag-based filtering
    if (filter.tags && filter.tags.length > 0) {
      const tagConditions = filter.tags.map((tag, index) => {
        expressionValues[`:tag${index}`] = { S: tag };
        return `contains(#tags, :tag${index})`;
      });
      filterExpressions.push(`(${tagConditions.join(' OR ')})`);
      expressionNames['#tags'] = 'tags';
    }
    
    // Status filtering
    if (filter.status) {
      filterExpressions.push('#status = :status');
      expressionNames['#status'] = 'status';
      expressionValues[':status'] = { S: filter.status };
    }
    
    // Category filtering
    if (filter.category) {
      filterExpressions.push('#category = :category');
      expressionNames['#category'] = 'category';
      expressionValues[':category'] = { S: filter.category };
    }
    
    // Priority filtering
    if (filter.priority) {
      filterExpressions.push('#priority = :priority');
      expressionNames['#priority'] = 'priority';
      expressionValues[':priority'] = { S: filter.priority };
    }
  }
  
  // Combine filter expressions
  if (filterExpressions.length > 0) {
    query.filter = {
      expression: filterExpressions.join(' AND '),
      expressionNames,
      expressionValues
    };
  }
  
  // Add pagination
  if (limit) {
    query.limit = limit;
  }
  
  if (nextToken) {
    query.nextToken = nextToken;
  }
  
  return query;
}

export function response(ctx) {
  // Apply search term filtering if provided (client-side filtering for text search)
  let items = ctx.result.items || [];
  
  if (ctx.args.filter && ctx.args.filter.searchTerm) {
    const searchTerm = ctx.args.filter.searchTerm.toLowerCase();
    items = items.filter(task => 
      task.title.toLowerCase().includes(searchTerm) ||
      (task.description && task.description.toLowerCase().includes(searchTerm))
    );
  }
  
  return {
    items,
    nextToken: ctx.result.nextToken
  };
}
