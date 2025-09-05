import { useState, useEffect } from 'react';
import { SortCriterion } from '@/types/client';

export function useUrlParams() {
  const [sortCriteria, setSortCriteria] = useState<SortCriterion[]>([]);

  useEffect(() => {
    // Read from URL params on mount
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const sortParam = urlParams.get('sort');
      
      if (sortParam) {
        try {
          const criteria = JSON.parse(decodeURIComponent(sortParam));
          setSortCriteria(criteria);
        } catch (error) {
          console.error('Failed to parse sort criteria from URL:', error);
        }
      }
    }
  }, []);

  const updateUrlParams = (criteria: SortCriterion[]) => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      
      if (criteria.length > 0) {
        url.searchParams.set('sort', encodeURIComponent(JSON.stringify(criteria)));
      } else {
        url.searchParams.delete('sort');
      }
      
      window.history.replaceState({}, '', url.toString());
    }
    setSortCriteria(criteria);
  };

  return [sortCriteria, updateUrlParams] as const;
}
