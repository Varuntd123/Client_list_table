import { Client, SortCriterion, SortDirection } from '@/types/client';

export function applySorting(clients: Client[], criteria: SortCriterion[]): Client[] {
  if (criteria.length === 0) return clients;

  return [...clients].sort((a, b) => {
    for (const criterion of criteria) {
      const { field, direction } = criterion;
      let comparison = 0;

      const aValue = a[field];
      const bValue = b[field];

      if (aValue instanceof Date && bValue instanceof Date) {
        comparison = aValue.getTime() - bValue.getTime();
      } else if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.localeCompare(bValue);
      } else {
        comparison = String(aValue).localeCompare(String(bValue));
      }

      if (direction === 'desc') {
        comparison = -comparison;
      }

      if (comparison !== 0) {
        return comparison;
      }
    }
    return 0;
  });
}

export function getFieldDisplayName(field: string): string {
  const fieldNames: Record<string, string> = {
    clientId: 'Client ID',
    name: 'Client Name',
    email: 'Email',
    createdAt: 'Created At',
    updatedAt: 'Updated At',
    status: 'Status'
  };
  return fieldNames[field] || field;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}
