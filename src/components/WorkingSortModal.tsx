'use client';

import { useState, useEffect } from 'react';
import { SortCriterion, SortableField, SortDirection } from '@/types/client';
import { getFieldDisplayName } from '@/lib/sorting';

interface WorkingSortModalProps {
  criteria: SortCriterion[];
  onApplySort: (criteria: SortCriterion[]) => void;
}

const availableFields: SortableField[] = ['clientId', 'name', 'email', 'status', 'createdAt', 'updatedAt'];

export function WorkingSortModal({ criteria, onApplySort }: WorkingSortModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localCriteria, setLocalCriteria] = useState<SortCriterion[]>(criteria);

  useEffect(() => {
    setLocalCriteria(criteria);
  }, [criteria]);

  const addCriterion = () => {
    console.log('Add criterion clicked');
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
    console.log('Apply sort clicked', localCriteria);
    onApplySort(localCriteria);
    setIsOpen(false);
  };

  const handleClearAll = () => {
    setLocalCriteria([]);
  };

  const handleOpenModal = () => {
    console.log('Sort button clicked');
    setIsOpen(true);
  };

  const canAddMore = localCriteria.length < availableFields.length;

  if (!isOpen) {
    return (
      <button
        onClick={handleOpenModal}
        className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 gap-2"
        style={{ cursor: 'pointer' }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46 22,3"></polygon>
        </svg>
        Sort ({localCriteria.length})
      </button>
    );
  }

  return (
    <div style={{ position: 'fixed', inset: '0', zIndex: 9999 }}>
      {/* Backdrop */}
      <div 
        onClick={() => setIsOpen(false)}
        style={{
          position: 'fixed',
          inset: '0',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          cursor: 'pointer'
        }}
      />
      
      {/* Modal */}
      <div style={{
        position: 'fixed',
        inset: '0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          maxWidth: '768px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}>
          <div style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '600', margin: '0' }}>Sort By</h2>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                  borderRadius: '4px'
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div style={{ marginBottom: '24px' }}>
              {localCriteria.length === 0 && (
                <p style={{ 
                  textAlign: 'center', 
                  padding: '32px 0', 
                  color: '#6b7280',
                  margin: '0'
                }}>
                  No sort criteria added yet. Click "Add Sort" to get started.
                </p>
              )}

              {localCriteria.map((criterion, index) => (
                <div
                  key={criterion.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px',
                    backgroundColor: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    marginBottom: '8px'
                  }}
                >
                  <div style={{ 
                    fontSize: '14px', 
                    color: '#6b7280', 
                    width: '24px',
                    textAlign: 'center'
                  }}>
                    {index + 1}
                  </div>
                  
                  <div style={{ flex: '1', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <select
                      value={criterion.field}
                      onChange={(e) => updateCriterion(criterion.id, e.target.value as SortableField, criterion.direction)}
                      style={{
                        flex: '1',
                        height: '40px',
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        backgroundColor: 'white'
                      }}
                    >
                      {availableFields.map((field) => (
                        <option key={field} value={field}>
                          {getFieldDisplayName(field)}
                        </option>
                      ))}
                    </select>
                    
                    <button
                      onClick={() => updateCriterion(
                        criterion.id,
                        criterion.field,
                        criterion.direction === 'asc' ? 'desc' : 'asc'
                      )}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        backgroundColor: 'white',
                        cursor: 'pointer',
                        fontSize: '14px'
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m21 16-4 4-4-4"></path>
                        <path d="m21 8-4-4-4 4"></path>
                        <path d="M17 20V4"></path>
                      </svg>
                      {criterion.direction === 'asc' ? 'A-Z' : 'Z-A'}
                    </button>
                  </div>
                  
                  <button
                    onClick={() => removeCriterion(criterion.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '8px',
                      color: '#6b7280',
                      borderRadius: '4px'
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '24px',
              borderTop: '1px solid #e5e7eb'
            }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={addCriterion}
                  disabled={!canAddMore}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '8px 16px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    backgroundColor: canAddMore ? 'white' : '#f3f4f6',
                    cursor: canAddMore ? 'pointer' : 'not-allowed',
                    fontSize: '14px',
                    opacity: canAddMore ? 1 : 0.5
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14"></path>
                    <path d="M12 5v14"></path>
                  </svg>
                  Add Sort
                </button>
                
                {localCriteria.length > 0 && (
                  <button
                    onClick={handleClearAll}
                    style={{
                      padding: '8px 16px',
                      border: 'none',
                      borderRadius: '6px',
                      backgroundColor: 'transparent',
                      cursor: 'pointer',
                      fontSize: '14px',
                      color: '#6b7280'
                    }}
                  >
                    Clear all
                  </button>
                )}
              </div>

              <button
                onClick={handleApplySort}
                style={{
                  padding: '8px 16px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                Apply Sort
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
