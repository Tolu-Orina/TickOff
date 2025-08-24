'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface TaskFiltersProps {
  statusFilter: string;
  onStatusChange: (status: string) => void;
  categoryFilter: string;
  onCategoryChange: (category: string) => void;
  priorityFilter: string;
  onPriorityChange: (priority: string) => void;
  onClearFilters: () => void;
}

const statuses = ['Status', 'TODO', 'IN_PROGRESS', 'DONE'];
const categories = ['Category', 'WORK', 'PERSONAL', 'HEALTH', 'LEARNING', 'FINANCE', 'OTHER'];
const priorities = ['Urgency', 'LOW', 'MEDIUM', 'HIGH'];

export function TaskFilters({
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  priorityFilter,
  onPriorityChange,
  onClearFilters,
}: TaskFiltersProps) {
  const hasActiveFilters = statusFilter !== 'Status' || categoryFilter !== 'Category' || priorityFilter !== 'Urgency';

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
    <div className="space-y-4 p-4 bg-slate-50/50 rounded-lg border border-slate-200/50">
      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="w-[140px] bg-white/95 backdrop-blur-sm border-slate-300 hover:bg-white transition-all duration-200">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((status) => (
              <SelectItem key={status} value={status}>
                <div className="flex items-center gap-2">
                  {status !== 'Status' && (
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
                  )}
                  {status === 'Status' && status}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={categoryFilter} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-[140px] bg-white/95 backdrop-blur-sm border-slate-300 hover:bg-white transition-all duration-200">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {getCategoryDisplayName(category)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={priorityFilter} onValueChange={onPriorityChange}>
          <SelectTrigger className="w-[140px] bg-white/95 backdrop-blur-sm border-slate-300 hover:bg-white transition-all duration-200">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            {priorities.map((priority) => (
              <SelectItem key={priority} value={priority}>
                <div className="flex items-center gap-2">
                  {priority !== 'Urgency' && (
                    <Badge 
                      variant="secondary" 
                      className={
                        priority === 'HIGH' ? 'bg-rose-100 text-rose-700' :
                        priority === 'MEDIUM' ? 'bg-amber-100 text-amber-700' :
                        'bg-emerald-100 text-emerald-700'
                      }
                    >
                      {getPriorityDisplayName(priority)}
                    </Badge>
                  )}
                  {priority === 'Urgency' && priority}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button variant="outline" size="sm" onClick={onClearFilters} className="bg-white/95 backdrop-blur-sm border-slate-300 hover:bg-white transition-all duration-200">
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
}
