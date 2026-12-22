export function siteBrand(pathname: string) {
  const path = pathname.replace(/\/$/, '');
  if (path === '/suami' || path.startsWith('/suami/')) return 'suami';
  return ['', '/bantuan', '/carian', '/glosari', '/privasi', '/terma'].includes(path) ? 'kita' : 'isteri';
}
