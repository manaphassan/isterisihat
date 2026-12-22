export function siteBrand(pathname: string) {
  const path = pathname.replace(/\/$/, '');
  if (path === '/suami' || path.startsWith('/suami/')) return 'suami';
  return ['', '/bantuan', '/carian', '/privasi', '/terma'].includes(path) ? 'kita' : 'isteri';
}
