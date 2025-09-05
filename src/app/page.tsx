'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { ClientTable } from '@/components/ClientTable';
import { Button } from '@/components/ui/button';
import { mockClients } from '@/data/mockClients';
import { SortCriterion } from '@/types/client';
import { applySorting } from '@/lib/sorting';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useUrlParams } from '@/hooks/useUrlParams';
import { Filter } from 'lucide-react';

const availableFields = ['clientId', 'name', 'email', 'status', 'createdAt', 'updatedAt'] as const;
type SortableField = typeof availableFields[number];

function SortConfigurationPanel({ criteria, onApplySort }: { criteria: SortCriterion[], onApplySort: (criteria: SortCriterion[]) => void }) {
  const [localCriteria, setLocalCriteria] = useState<SortCriterion[]>(criteria);

  useEffect(() => {
    setLocalCriteria(criteria);
  }, [criteria]);

  const addCriterion = () => {
    const usedFields = new Set(localCriteria.map(c => c.field));
    const availableField = availableFields.find(field => !usedFields.has(field));
    
    if (availableField) {
      const newCriterion: SortCriterion = {
        id: `sort-${Date.now()}`,
        field: availableField,
        direction: 'asc',
      };
      const newCriteria = [...localCriteria, newCriterion];
      setLocalCriteria(newCriteria);
      onApplySort(newCriteria);
    }
  };

  const updateCriterion = (id: string, field: SortableField, direction: 'asc' | 'desc') => {
    const newCriteria = localCriteria.map(c => c.id === id ? { ...c, field, direction } : c);
    setLocalCriteria(newCriteria);
    onApplySort(newCriteria);
  };

  const removeCriterion = (id: string) => {
    const newCriteria = localCriteria.filter(c => c.id !== id);
    setLocalCriteria(newCriteria);
    onApplySort(newCriteria);
  };

  const canAddMore = localCriteria.length < availableFields.length;

  return (
    <div className="w-80 bg-white border-r border-gray-200 p-6 h-full">
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-4">Sort Configuration</h2>
        
        <button
          onClick={addCriterion}
          disabled={!canAddMore}
          className="w-full mb-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <span className="text-lg">+</span>
          Add Sort
        </button>
      </div>

      <div className="space-y-4">
        {localCriteria.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">
              No sort criteria added. Click "Add Sort" to get started.
            </p>
          </div>
        )}

        {localCriteria.map((criterion, index) => (
          <div
            key={criterion.id}
            className="p-4 bg-gray-50 border border-gray-200 rounded-lg space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                Sort {index + 1}
              </span>
              <button
                onClick={() => removeCriterion(criterion.id)}
                className="text-gray-400 hover:text-red-600 p-1"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-2">
              <label className="block text-xs font-medium text-gray-600">
                Field
              </label>
              <select
                value={criterion.field}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => updateCriterion(criterion.id, e.target.value as SortableField, criterion.direction)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {availableFields.map((field) => (
                  <option key={field} value={field}>
                    {field === 'clientId' ? 'Client ID' :
                     field === 'createdAt' ? 'Created At' :
                     field === 'updatedAt' ? 'Updated At' :
                     field.charAt(0).toUpperCase() + field.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="block text-xs font-medium text-gray-600">
                Direction
              </label>
              <button
                onClick={() => updateCriterion(
                  criterion.id,
                  criterion.field,
                  criterion.direction === 'asc' ? 'desc' : 'asc'
                )}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {criterion.direction === 'asc' ? 'Ascending (A-Z)' : 'Descending (Z-A)'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [sortCriteria, setSortCriteria] = useLocalStorage<SortCriterion[]>('client-sort-criteria', []);
  const [appliedSortCriteria, setAppliedSortCriteria] = useState<SortCriterion[]>([]);
  const [urlSortCriteria, updateUrlParams] = useUrlParams();

  // Initialize applied criteria from localStorage or URL params
  useEffect(() => {
    if (urlSortCriteria.length > 0) {
      setAppliedSortCriteria(urlSortCriteria);
      setSortCriteria(urlSortCriteria);
    } else if (sortCriteria.length > 0) {
      setAppliedSortCriteria(sortCriteria);
    }
  }, [urlSortCriteria, sortCriteria]);

  const sortedClients = useMemo(() => {
    return applySorting(mockClients, appliedSortCriteria);
  }, [appliedSortCriteria]);

  const handleApplySort = (newCriteria: SortCriterion[]) => {
    setSortCriteria(newCriteria);
    setAppliedSortCriteria(newCriteria);
    updateUrlParams(newCriteria);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sort Configuration Panel */}
      <SortConfigurationPanel
        criteria={sortCriteria}
        onApplySort={handleApplySort}
      />
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="container mx-auto py-8 px-6">
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h1 className="text-4xl font-bold tracking-tight">Client List Management</h1>
              <p className="text-muted-foreground text-lg">
                Multi-sort table with drag-and-drop priority ordering
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-semibold">Clients</h2>
                  <div className="text-sm text-muted-foreground">
                    {sortedClients.length} clients total
                  </div>
                </div>
              </div>
              
              <ClientTable clients={sortedClients} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
