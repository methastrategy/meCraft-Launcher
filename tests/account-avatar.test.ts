import { describe, expect, it } from 'vitest';
import { accountAvatarUrl } from '../packages/core-bridge/src/account-avatar';

describe('Account avatar URL', () => {
  it('allows an HTTPS profile photo', () => {
    expect(accountAvatarUrl('https://example.org/photo.png')).toBe('https://example.org/photo.png');
  });

  it.each([undefined, 'invalid', 'javascript:alert(1)', 'https://api.dicebear.com./avatar?seed=example'])(
    'falls back to local initials when the avatar cannot be used',
    (url) => expect(accountAvatarUrl(url)).toBeUndefined(),
  );
});
