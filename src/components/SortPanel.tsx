'use client';

import { useState } from 'react';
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
import { Select } from '@/components/ui/select';
import { SortCriterion, SortableField, SortDirection } from '@/types/client';
import { getFieldDisplayName } from '@/lib/sorting';
import { Plus, X, GripVertical, ArrowUpDown } from 'lucide-react';

interface SortPanelProps {
  criteria: SortCriterion[];
  onCriteriaChange: (criteria: SortCriterion[]) => void;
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
      >
        <GripVertical className="h-4 w-4 text-muted-foreground" />
      </div>
      
      <div className="flex-1 flex items-center gap-2">
        <Select
          value={criterion.field}
          onChange={(e) => onUpdate(criterion.id, e.target.value as SortableField, criterion.direction)}
        >
          {availableFields.map((field) => (
            <option key={field} value={field}>
              {getFieldDisplayName(field)}
            </option>
          ))}
        </Select>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => onUpdate(
            criterion.id,
            criterion.field,
            criterion.direction === 'asc' ? 'desc' : 'asc'
          )}
          className="flex items-center gap-1"
        >
          <ArrowUpDown className="h-3 w-3" />
          {criterion.direction === 'asc' ? 'Ascending' : 'Descending'}
        </Button>
      </div>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onRemove(criterion.id)}
        className="text-muted-foreground hover:text-destructive"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}

export function SortPanel({ criteria, onCriteriaChange }: SortPanelProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const [pendingCriteria, setPendingCriteria] = useState<SortCriterion[]>(criteria);
  const [dirty, setDirty] = useState(false);

  // Sync pendingCriteria with criteria when criteria changes externally
  useEffect(() => {
    setPendingCriteria(criteria);
    setDirty(false);
  }, [criteria]);

  const addCriterion = () => {
    const usedFields = new Set(pendingCriteria.map(c => c.field));
    const availableField = availableFields.find(field => !usedFields.has(field));
    if (availableField) {
      const newCriterion: SortCriterion = {
        id: `sort-${Date.now()}`,
        field: availableField,
        direction: 'asc',
      };
      setPendingCriteria([...pendingCriteria, newCriterion]);
      setDirty(true);
    }
  };

  const updateCriterion = (id: string, field: SortableField, direction: SortDirection) => {
    setPendingCriteria(
      pendingCriteria.map(c => c.id === id ? { ...c, field, direction } : c)
    );
    setDirty(true);
  };

  const removeCriterion = (id: string) => {
    setPendingCriteria(pendingCriteria.filter(c => c.id !== id));
    setDirty(true);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = pendingCriteria.findIndex(c => c.id === active.id);
      const newIndex = pendingCriteria.findIndex(c => c.id === over.id);
      setPendingCriteria(arrayMove(pendingCriteria, oldIndex, newIndex));
      setDirty(true);
    }
  };

  const canAddMore = pendingCriteria.length < availableFields.length;

  const handleApplySort = () => {
    onCriteriaChange(pendingCriteria);
    setDirty(false);
  };

  return (
    <div className="space-y-4 p-4 border rounded-lg bg-muted/20 transition-all duration-200">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Sort By</h3>
        <Button
          onClick={addCriterion}
          disabled={!canAddMore}
          size="sm"
          className="flex items-center gap-1 transition-all duration-200 hover:scale-105"
        >
          <Plus className="h-4 w-4" />
          Add Sort
        </Button>
      </div>

      {pendingCriteria.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No sort criteria added. Click "Add Sort" to get started.
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={pendingCriteria.map(c => c.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-2">
              {pendingCriteria.map((criterion, index) => (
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
      <div className="flex justify-end mt-4">
        <Button
          variant="default"
          size="lg"
          onClick={handleApplySort}
          disabled={!dirty}
        >
          Apply Sort
        </Button>
      </div>
    </div>
  );
}
