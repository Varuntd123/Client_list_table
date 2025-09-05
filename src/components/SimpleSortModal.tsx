'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { SortCriterion, SortableField, SortDirection } from '@/types/client';
import { getFieldDisplayName } from '@/lib/sorting';
import { Plus, X, Filter, ArrowUpDown } from 'lucide-react';

interface SimpleSortModalProps {
  criteria: SortCriterion[];
  onApplySort: (criteria: SortCriterion[]) => void;
}

const availableFields: SortableField[] = ['clientId', 'name', 'email', 'status', 'createdAt', 'updatedAt'];

export function SimpleSortModal({ criteria, onApplySort }: SimpleSortModalProps) {
  const [isOpen, setIsOpen] = useState(false);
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
      setLocalCriteria([...localCriteria, newCriterion]);
    }
  };

  const updateCriterion = (id: string, field: SortableField, direction: SortDirection) => {
    setLocalCriteria(
      localCriteria.map(c => c.id === id ? { ...c, field, direction } : c)
    );
  };

  const removeCriterion = (id: string) => {
    setLocalCriteria(localCriteria.filter(c => c.id !== id));
  };

  const handleApplySort = () => {
    onApplySort(localCriteria);
    setIsOpen(false);
  };

  const handleClearAll = () => {
    setLocalCriteria([]);
  };

  const canAddMore = localCriteria.length < availableFields.length;

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        className="flex items-center gap-2"
        onClick={() => setIsOpen(true)}
        aria-label={`Open sort dialog. Currently ${localCriteria.length} sort criteria applied`}
      >
        <Filter size={16} />
        Sort ({localCriteria.length})
      </Button>
    );
  }

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={() => setIsOpen(false)}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Sort By</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
              >
                <X size={16} />
              </Button>
            </div>

            <div className="space-y-4">
              {localCriteria.length === 0 && (
                <p className="text-muted-foreground text-center py-8">
                  No sort criteria added yet. Click "Add Sort" to get started.
                </p>
              )}

              {localCriteria.map((criterion, index) => (
                <div
                  key={criterion.id}
                  className="flex items-center gap-2 p-3 bg-gray-50 border rounded-lg"
                >
                  <div className="text-sm text-gray-500 w-6">
                    {index + 1}
                  </div>
                  
                  <div className="flex-1 flex items-center gap-2">
                    <select
                      value={criterion.field}
                      onChange={(e) => updateCriterion(criterion.id, e.target.value as SortableField, criterion.direction)}
                      className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 appearance-none"
                    >
                      {availableFields.map((field) => (
                        <option key={field} value={field}>
                          {getFieldDisplayName(field)}
                        </option>
                      ))}
                    </select>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateCriterion(
                        criterion.id,
                        criterion.field,
                        criterion.direction === 'asc' ? 'desc' : 'asc'
                      )}
                      className="flex items-center gap-1"
                    >
                      <ArrowUpDown size={12} />
                      {criterion.direction === 'asc' ? 'A-Z' : 'Z-A'}
                    </Button>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeCriterion(criterion.id)}
                    className="text-muted-foreground hover:text-red-600"
                  >
                    <X size={16} />
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-6 border-t mt-6">
              <div className="flex gap-2">
                <Button
                  onClick={addCriterion}
                  disabled={!canAddMore}
                  size="sm"
                  variant="outline"
                  className="flex items-center gap-1"
                >
                  <Plus size={16} />
                  Add Sort
                </Button>
                
                {localCriteria.length > 0 && (
                  <Button
                    onClick={handleClearAll}
                    size="sm"
                    variant="ghost"
                    className="text-muted-foreground"
                  >
                    Clear all
                  </Button>
                )}
              </div>

              <Button
                onClick={handleApplySort}
                className="bg-blue-600 text-white hover:bg-blue-700"
              >
                Apply Sort
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
