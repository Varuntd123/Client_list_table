'use client';

import { Client } from '@/types/client';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/sorting';

interface ClientTableProps {
  clients: Client[];
}

export function ClientTable({ clients }: ClientTableProps) {
  const getStatusVariant = (status: Client['status']) => {
    switch (status) {
      case 'active':
        return 'default';
      case 'inactive':
        return 'secondary';
      case 'pending':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="rounded-md border">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/50">
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                  Client ID
                </th>
                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                  Name
                </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Email
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Status
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Created At
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Updated At
              </th>
            </tr>
          </thead>
          <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-b transition-colors hover:bg-muted/50">
                  <td className="p-4 align-middle text-blue-600 font-bold">
                    {client.clientId}
                  </td>
                  <td className="p-4 align-middle font-medium">
                    {client.name}
                  </td>
                  <td className="p-4 align-middle text-muted-foreground">
                    {client.email}
                  </td>
                  <td className="p-4 align-middle">
                    <Badge variant={getStatusVariant(client.status)}>
                      {client.status}
                    </Badge>
                  </td>
                  <td className="p-4 align-middle text-muted-foreground">
                    {formatDate(client.createdAt)}
                  </td>
                  <td className="p-4 align-middle text-muted-foreground">
                    {formatDate(client.updatedAt)}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
