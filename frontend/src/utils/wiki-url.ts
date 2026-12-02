export function getMobileWikiUrl(link: string): string {
  const url = new URL(link);
  url.searchParams.set('mobileaction', 'toggle_view_mobile');
  return url.toString();
}
