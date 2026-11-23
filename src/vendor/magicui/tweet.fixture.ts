// SPDX-License-Identifier: AGPL-3.0-or-later
// A minimal, offline syndication-API tweet for the vendored Magic UI tweet
// card stories and tests. Ours, not vendored.
import type { Tweet } from 'react-tweet/api';

const AVATAR =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><circle cx='24' cy='24' r='24' fill='#7c3aed'/></svg>");

export const SAMPLE_TWEET: Tweet = {
  __typename: 'Tweet',
  lang: 'en',
  created_at: '2026-11-01T12:00:00.000Z',
  display_text_range: [0, 44],
  entities: { hashtags: [], urls: [], user_mentions: [], symbols: [] },
  id_str: '1850000000000000000',
  text: 'Shipping an animated UI library this week.',
  user: {
    id_str: '42',
    name: 'Zephyrex Studio',
    profile_image_url_https: AVATAR,
    profile_image_shape: 'Circle',
    screen_name: 'zephyrex',
    verified: false,
    is_blue_verified: true,
  },
  edit_control: {
    edit_tweet_ids: ['1850000000000000000'],
    editable_until_msecs: '0',
    is_edit_eligible: false,
    edits_remaining: '0',
  },
  isEdited: false,
  isStaleEdit: false,
  favorite_count: 12,
  conversation_count: 3,
  news_action_type: 'conversation',
};
