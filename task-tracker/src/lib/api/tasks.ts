// Task API Service using AWS Amplify v6
import { generateClient } from 'aws-amplify/api';
import { getCurrentUser } from 'aws-amplify/auth';
import { Amplify } from 'aws-amplify';
import awsconfig from '@/lib/aws-exports';

// Import generated GraphQL operations
import * as mutations from '@/graphql/mutations';
import * as queries from '@/graphql/queries';
import { Task, CreateTaskInput, UpdateTaskInput } from '@/API';

// Ensure Amplify is configured
try {
  Amplify.configure(awsconfig);
} catch (error) {
  console.error('Error configuring Amplify:', error);
}

const client = generateClient();

// Get user ID from Cognito authentication
async function getUserId(): Promise<string> {
  try {
    const user = await getCurrentUser();
    return user.userId;
  } catch (error) {
    console.error('Error getting user ID:', error);
    throw new Error('User not authenticated');
  }
}

// Fetch tasks with optional filtering
export async function fetchTasks({ status, category, limit, nextToken }: {
  status?: string;
  category?: string;
  limit?: number;
  nextToken?: string;
} = {}): Promise<{ items: Task[]; nextToken?: string | null }> {
  try {
    // Verify Amplify is configured
    const config = Amplify.getConfig();
    if (!config.API?.GraphQL) {
      throw new Error('Amplify GraphQL API not configured');
    }

    const userId = await getUserId();
    
    const response = await client.graphql({
      query: queries.listTasks,
      variables: {
        userId,
        status,
        category,
        limit,
        nextToken,
      },
    });

    return response.data.listTasks;
  } catch (error) {
    console.error('Error fetching tasks:', error);
    throw error;
  }
}

// Create a new task
export async function addTask(input: CreateTaskInput): Promise<Task> {
  try {
    // Verify Amplify is configured
    const config = Amplify.getConfig();
    if (!config.API?.GraphQL) {
      throw new Error('Amplify GraphQL API not configured');
    }

    const userId = await getUserId();
    
    const response = await client.graphql({
      query: mutations.createTask,
      variables: {
        userId,
        input,
      },
    });

    return response.data.createTask;
  } catch (error) {
    console.error('Error creating task:', error);
    throw error;
  }
}

// Update an existing task
export async function editTask(taskId: string, input: UpdateTaskInput): Promise<Task> {
  try {
    // Verify Amplify is configured
    const config = Amplify.getConfig();
    if (!config.API?.GraphQL) {
      throw new Error('Amplify GraphQL API not configured');
    }

    const userId = await getUserId();
    
    const response = await client.graphql({
      query: mutations.updateTask,
      variables: {
        userId,
        taskId,
        input,
      },
    });

    return response.data.updateTask;
  } catch (error) {
    console.error('Error updating task:', error);
    throw error;
  }
}

// Delete a task
export async function removeTask(taskId: string): Promise<boolean> {
  try {
    // Verify Amplify is configured
    const config = Amplify.getConfig();
    if (!config.API?.GraphQL) {
      throw new Error('Amplify GraphQL API not configured');
    }

    const userId = await getUserId();
    
    const response = await client.graphql({
      query: mutations.deleteTask,
      variables: {
        userId,
        taskId,
      },
    });

    return response.data.deleteTask;
  } catch (error) {
    console.error('Error deleting task:', error);
    throw error;
  }
}

// Get a single task
export async function getTask(taskId: string): Promise<Task | null> {
  try {
    // Verify Amplify is configured
    const config = Amplify.getConfig();
    if (!config.API?.GraphQL) {
      throw new Error('Amplify GraphQL API not configured');
    }

    const userId = await getUserId();
    
    const response = await client.graphql({
      query: queries.getTask,
      variables: {
        userId,
        taskId,
      },
    });

    return response.data.getTask || null;
  } catch (error) {
    console.error('Error fetching task:', error);
    throw error;
  }
}

// TODO: Implement real-time subscriptions when schema is updated
// For now, return a no-op function
export function subscribeToChanges(userId: string, onNext: (task: Task) => void) {
  console.log('Real-time subscriptions not yet implemented');
  return () => {}; // No-op unsubscribe function
}
