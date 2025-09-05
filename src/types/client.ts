export interface Client {
  id: string;
  clientId: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  status: 'active' | 'inactive' | 'pending';
}

export type SortDirection = 'asc' | 'desc';

export type SortableField = keyof Omit<Client, 'id'>;

export interface SortCriterion {
  id: string;
  field: SortableField;
  direction: SortDirection;
}

export interface SortConfig {
  criteria: SortCriterion[];
}
