/** Legacy generated avatars encoded an account identifier in the request URL. */
export function accountAvatarUrl(value?: string | null): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname.replace(/\.$/, '') !== 'api.dicebear.com' &&
      !url.username && !url.password ? url.href : undefined;
  } catch {
    return undefined;
  }
}
