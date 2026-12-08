import { describe, expect, it } from 'vitest';
import { MAX_RECENT_TOPICS, parseRecentTopics, pushRecentTopic } from './recentTopics';

describe('recent topics', () => {
  it('parses only unique positive integer ids, capped', () => {
    expect(parseRecentTopics(null)).toEqual([]);
    expect(parseRecentTopics({ a: 1 })).toEqual([]);
    expect(parseRecentTopics([3, '4', 0, -1, 1.5, 3, 7, 8, 9, 10, 11])).toEqual([3, 7, 8, 9, 10]);
  });

  it('puts the newest first, without duplicates, max 5', () => {
    let list: number[] = [];
    for (const id of [1, 2, 3, 4, 5, 6]) list = pushRecentTopic(list, id);
    expect(list).toEqual([6, 5, 4, 3, 2]);
    expect(pushRecentTopic(list, 3)).toEqual([3, 6, 5, 4, 2]);
    expect(list.length).toBe(MAX_RECENT_TOPICS);
  });
});
