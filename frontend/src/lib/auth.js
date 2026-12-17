export function getToken() {
  return localStorage.getItem('token') || sessionStorage.getItem('token');
}

export function isLoggedIn() {
  return Boolean(getToken());
}

export function buildLoginRedirect(locationLike) {
  const from = typeof locationLike === 'string'
    ? locationLike
    : `${locationLike?.pathname || '/'}${locationLike?.search || ''}${locationLike?.hash || ''}`;
  return `/signin?redirect=${encodeURIComponent(from || '/')}`;
}
