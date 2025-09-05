'use client';

import { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select } from '@/components/ui/select';
import { SortCriterion, SortableField, SortDirection } from '@/types/client';
import { getFieldDisplayName } from '@/lib/sorting';
import { Plus, X, GripVertical, ArrowUpDown, Filter } from 'lucide-react';

interface SortPanelModalProps {
  criteria: SortCriterion[];
  onApplySort: (criteria: SortCriterion[]) => void;
}

const availableFields: SortableField[] = ['clientId', 'name', 'email', 'status', 'createdAt', 'updatedAt'];

function SortableItem({ criterion, onUpdate, onRemove }: {
  criterion: SortCriterion;
  onUpdate: (id: string, field: SortableField, direction: SortDirection) => void;
  onRemove: (id: string) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: criterion.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-2 p-3 bg-background border rounded-lg transition-all duration-200 ${
        isDragging ? 'opacity-50 scale-105 shadow-lg' : 'hover:shadow-md'
      }`}
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab hover:cursor-grabbing p-1 hover:bg-muted rounded"
        aria-label="Drag to reorder"
      >
        <GripVertical size={16} className="text-muted-foreground" />
      </div>
      
      <div className="flex-1 flex items-center gap-2">
        <select
          value={criterion.field}
          onChange={(e) => onUpdate(criterion.id, e.target.value as SortableField, criterion.direction)}
          className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 appearance-none"
          aria-label="Select field to sort by"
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
          onClick={() => onUpdate(
            criterion.id,
            criterion.field,
            criterion.direction === 'asc' ? 'desc' : 'asc'
          )}
          className="flex items-center gap-1"
          aria-label={`Toggle sort direction, currently ${criterion.direction === 'asc' ? 'ascending' : 'descending'}`}
        >
          <ArrowUpDown size={12} />
          {criterion.direction === 'asc' ? 'A-Z' : 'Z-A'}
        </Button>
      </div>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onRemove(criterion.id)}
        className="text-muted-foreground hover:text-destructive"
        aria-label="Remove sort criterion"
      >
        <X size={16} />
      </Button>
    </div>
  );
}

export function SortPanelModal({ criteria, onApplySort }: SortPanelModalProps) {
  const [open, setOpen] = useState(false);
  const [localCriteria, setLocalCriteria] = useState<SortCriterion[]>(criteria);

  // Sync with external criteria changes
  useEffect(() => {
    setLocalCriteria(criteria);
  }, [criteria]);
  
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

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

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = localCriteria.findIndex(c => c.id === active.id);
      const newIndex = localCriteria.findIndex(c => c.id === over.id);
      
      setLocalCriteria(arrayMove(localCriteria, oldIndex, newIndex));
    }
  };

  const handleApplySort = () => {
    onApplySort(localCriteria);
    setOpen(false);
  };

  const handleClearAll = () => {
    setLocalCriteria([]);
  };

  const canAddMore = localCriteria.length < availableFields.length;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center gap-2"
          aria-label={`Open sort dialog. Currently ${localCriteria.length} sort criteria applied`}
        >
          <Filter size={16} aria-hidden="true" />
          Sort ({localCriteria.length})
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Sort By</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {localCriteria.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No sort criteria added. Click "Add Sort" to get started.
            </div>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext items={localCriteria.map(c => c.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                  {localCriteria.map((criterion, index) => (
                    <div key={criterion.id} className="flex items-center gap-2">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <SortableItem
                          criterion={criterion}
                          onUpdate={updateCriterion}
                          onRemove={removeCriterion}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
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
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            aria-label={`Apply ${localCriteria.length} sort criteria to the table`}
          >
            Apply Sort
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
