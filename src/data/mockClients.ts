import { Client } from '@/types/client';

export const mockClients: Client[] = [
  {
    id: '1',
    clientId: '20',
    name: 'John Smith',
    email: 'john.smith@example.com',
    createdAt: new Date('2023-01-15T10:30:00Z'),
    updatedAt: new Date('2024-08-20T14:22:00Z'),
    status: 'active'
  },
  {
    id: '2',
    clientId: '21',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    createdAt: new Date('2023-03-22T09:15:00Z'),
    updatedAt: new Date('2024-09-01T11:45:00Z'),
    status: 'active'
  },
  {
    id: '3',
    clientId: '22',
    name: 'Michael Brown',
    email: 'michael.brown@business.org',
    createdAt: new Date('2022-11-08T16:20:00Z'),
    updatedAt: new Date('2024-07-15T08:30:00Z'),
    status: 'inactive'
  },
  {
    id: '4',
    clientId: '23',
    name: 'Emily Davis',
    email: 'emily.davis@startup.io',
    createdAt: new Date('2024-01-10T13:45:00Z'),
    updatedAt: new Date('2024-09-03T16:10:00Z'),
    status: 'pending'
  },
  {
    id: '5',
    clientId: '24',
    name: 'David Wilson',
    email: 'david.wilson@tech.com',
    createdAt: new Date('2023-06-30T11:00:00Z'),
    updatedAt: new Date('2024-08-28T09:20:00Z'),
    status: 'active'
  },
  {
    id: '6',
    clientId: '25',
    name: 'Lisa Anderson',
    email: 'lisa.anderson@corp.net',
    createdAt: new Date('2023-09-12T14:30:00Z'),
    updatedAt: new Date('2024-08-25T12:15:00Z'),
    status: 'inactive'
  },
  {
    id: '7',
    clientId: '26',
    name: 'Robert Taylor',
    email: 'robert.taylor@enterprise.com',
    createdAt: new Date('2022-12-05T08:45:00Z'),
    updatedAt: new Date('2024-09-02T15:30:00Z'),
    status: 'active'
  },
  {
    id: '8',
    clientId: '27',
    name: 'Jennifer Martinez',
    email: 'jennifer.martinez@solutions.biz',
    createdAt: new Date('2024-02-18T10:15:00Z'),
    updatedAt: new Date('2024-08-30T13:45:00Z'),
    status: 'pending'
  },
  {
    id: '9',
    clientId: '28',
    name: 'Christopher Lee',
    email: 'christopher.lee@digital.agency',
    createdAt: new Date('2023-04-07T12:20:00Z'),
    updatedAt: new Date('2024-08-22T10:50:00Z'),
    status: 'active'
  },
  {
    id: '10',
    clientId: '29',
    name: 'Amanda White',
    email: 'amanda.white@consulting.pro',
    createdAt: new Date('2023-08-14T15:10:00Z'),
    updatedAt: new Date('2024-09-04T14:25:00Z'),
    status: 'inactive'
  }
];
