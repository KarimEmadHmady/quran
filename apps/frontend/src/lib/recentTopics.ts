import { getItem, setItem, STORAGE_KEYS } from './localStore';

/** How many recently viewed topics are kept (and shown as chips on /topics). */
export const MAX_RECENT_TOPICS = 5;

const MAX_TOPIC_ID = 4_294_967_295;
const isTopicId = (x: unknown): x is number => Number.isInteger(x) && (x as number) > 0 && (x as number) <= MAX_TOPIC_ID;

/** Stored shape: number[] of topic ids, most recent first, unique, at most MAX_RECENT_TOPICS. */
export function parseRecentTopics(v: unknown): number[] {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter(isTopicId))].slice(0, MAX_RECENT_TOPICS);
}

/** Moves `id` to the front (newest first), dropping its older entry and anything past the limit. */
export function pushRecentTopic(list: number[], id: number): number[] {
  return [id, ...list.filter((x) => x !== id)].slice(0, MAX_RECENT_TOPICS);
}

export function readRecentTopics(): number[] {
  return parseRecentTopics(getItem<unknown>(STORAGE_KEYS.recentTopics, null));
}

/** Records a visit to a topic page. No write when it is already the most recent one. */
export function recordTopicVisit(id: number): void {
  if (!isTopicId(id)) return;
  const prev = readRecentTopics();
  if (prev[0] === id) return;
  setItem(STORAGE_KEYS.recentTopics, pushRecentTopic(prev, id));
}
