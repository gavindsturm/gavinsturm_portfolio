// Prefix a path with the site's base, so links work at a domain root or under /repo-name/.
export const u = (path: string): string => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
};
