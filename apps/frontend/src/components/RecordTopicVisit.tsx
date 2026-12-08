'use client';

import { useEffect } from 'react';
import { recordTopicVisit } from '@/lib/recentTopics';

/** Renders nothing: remembers this topic as recently viewed (localStorage only, no request). */
export function RecordTopicVisit({ id }: { id: number }) {
  useEffect(() => {
    recordTopicVisit(id);
  }, [id]);
  return null;
}
