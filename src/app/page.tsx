'use client';

import { useState, useMemo } from 'react';
import { ClientTable } from '@/components/ClientTable';
import { SortPanel } from '@/components/SortPanel';
import { mockClients } from '@/data/mockClients';
import { SortCriterion } from '@/types/client';
import { applySorting } from '@/lib/sorting';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export default function Home() {
  const [sortCriteria, setSortCriteria] = useLocalStorage<SortCriterion[]>('client-sort-criteria', []);

  const sortedClients = useMemo(() => {
    return applySorting(mockClients, sortCriteria);
  }, [sortCriteria]);

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Client List Management</h1>
          <p className="text-muted-foreground text-lg">
            Multi-sort table with drag-and-drop priority ordering
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <SortPanel
              criteria={sortCriteria}
              onCriteriaChange={setSortCriteria}
            />
          </div>

          <div className="lg:col-span-2">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Clients</h2>
                <div className="text-sm text-muted-foreground">
                  {sortedClients.length} clients total
                </div>
              </div>
              <ClientTable clients={sortedClients} />
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-muted/30 rounded-lg">
          <h3 className="text-lg font-semibold mb-3">How to Use</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div>
              <h4 className="font-medium text-foreground mb-2">Adding Sort Criteria</h4>
              <p>Click "Add Sort" to add a new sorting criterion. Choose the field and direction.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Reordering Priority</h4>
              <p>Drag the grip handle to reorder sort criteria. Higher criteria have priority.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Toggle Direction</h4>
              <p>Click the direction button to switch between ascending and descending order.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Persistence</h4>
              <p>Your sort configuration is automatically saved and restored when you return.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
