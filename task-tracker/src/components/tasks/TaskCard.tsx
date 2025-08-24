'use client';

import { motion } from 'framer-motion';
import { MoreHorizontal, Edit, Trash2, Calendar, AlertCircle } from 'lucide-react';
import { Task } from '@/API';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { format, isToday, isTomorrow, isYesterday } from 'date-fns';
import { Button } from '@/components/ui/button';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange: (taskId: string, status: string) => void;
}

const priorityColors: Record<string, string> = {
  LOW: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  MEDIUM: 'bg-amber-50 text-amber-700 border-amber-200',
  HIGH: 'bg-rose-50 text-rose-700 border-rose-200',
};

const statusColors: Record<string, string> = {
  TODO: 'bg-slate-50 text-slate-700 border-slate-200',
  IN_PROGRESS: 'bg-blue-50 text-blue-700 border-blue-200',
  DONE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const statuses = ['TODO', 'IN_PROGRESS', 'DONE'];

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'DONE';
  const isDueSoon = task.dueDate && !isOverdue && new Date(task.dueDate) <= new Date(Date.now() + 24 * 60 * 60 * 1000); // Due within 24 hours

  const formatDueDate = (date: string) => {
    const dueDate = new Date(date);
    if (isToday(dueDate)) return 'Today';
    if (isTomorrow(dueDate)) return 'Tomorrow';
    if (isYesterday(dueDate)) return 'Yesterday';
    return format(dueDate, 'MMM dd, yyyy');
  };

  // Helper function to get display name for status
  const getStatusDisplayName = (status: string) => {
    switch (status) {
      case 'TODO': return 'To Do';
      case 'IN_PROGRESS': return 'In Progress';
      case 'DONE': return 'Done';
      default: return status;
    }
  };

  // Helper function to get display name for priority
  const getPriorityDisplayName = (priority: string) => {
    switch (priority) {
      case 'LOW': return 'Low';
      case 'MEDIUM': return 'Medium';
      case 'HIGH': return 'High';
      default: return priority;
    }
  };

  // Helper function to get display name for category
  const getCategoryDisplayName = (category: string) => {
    switch (category) {
      case 'WORK': return 'Work';
      case 'PERSONAL': return 'Personal';
      case 'HEALTH': return 'Health';
      case 'LEARNING': return 'Learning';
      case 'FINANCE': return 'Finance';
      case 'OTHER': return 'Other';
      default: return category;
    }
  };

  return (
    <TooltipProvider>
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        whileHover={{ scale: 1.02, y: -2 }}
        transition={{ duration: 0.2 }}
      >
        <Card 
          className={`cursor-pointer transition-all duration-200 ${
            isOverdue 
              ? 'border-rose-100 bg-rose-50/20 shadow-rose-50/30 hover:shadow-rose-100/40' 
              : isDueSoon 
              ? 'border-amber-100 bg-amber-50/20 shadow-amber-50/30 hover:shadow-amber-100/40'
              : 'hover:shadow-lg border-slate-200 bg-white/90 backdrop-blur-sm hover:bg-white/95'
          }`}
        >
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <CardTitle className="text-sm font-medium line-clamp-2">{task.title}</CardTitle>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-8 w-8 p-0 hover:bg-gray-100"
                  aria-label="Task options"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onEdit(task)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => onDelete(task.taskId)}
                  className="text-red-600"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {task.description && (
            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
              {task.description}
            </p>
          )}
          
          <div className="flex flex-wrap gap-1.5">
            {task.priority && (
              <Badge 
                variant="secondary" 
                className={`${priorityColors[task.priority as keyof typeof priorityColors] || priorityColors.MEDIUM} border`}
              >
                {getPriorityDisplayName(task.priority)}
              </Badge>
            )}
            {task.category && (
              <Badge variant="outline" className="border-slate-300 text-slate-600 bg-slate-50/50">
                {getCategoryDisplayName(task.category)}
              </Badge>
            )}
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">Status</span>
              <Select 
                value={task.status} 
                onValueChange={(value: string) => onStatusChange(task.taskId, value)}
              >
                <SelectTrigger className="h-7 w-28 text-xs bg-white/80 backdrop-blur-sm border-slate-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant="secondary" 
                          className={
                            status === 'TODO' ? 'bg-slate-100 text-slate-700' :
                            status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-700' :
                            'bg-emerald-100 text-emerald-700'
                          }
                        >
                          {getStatusDisplayName(status)}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {task.dueDate && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">Due Date</span>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-slate-400" />
                  <span 
                    className={`text-xs font-medium ${
                      isOverdue 
                        ? 'text-rose-500' 
                        : isDueSoon 
                        ? 'text-amber-500'
                        : 'text-slate-600'
                    }`}
                  >
                    {formatDueDate(task.dueDate)}
                  </span>
                  {(isOverdue || isDueSoon) && (
                    <Tooltip>
                      <TooltipTrigger>
                        <AlertCircle className={`h-3 w-3 ${isOverdue ? 'text-rose-400' : 'text-amber-400'}`} />
                      </TooltipTrigger>
                      <TooltipContent>
                        {isOverdue ? 'This task is overdue!' : 'This task is due soon!'}
                      </TooltipContent>
                    </Tooltip>
                  )}
                </div>
              </div>
            )}
          </div>
        </CardContent>
        </Card>
      </motion.div>
    </TooltipProvider>
  );
}
