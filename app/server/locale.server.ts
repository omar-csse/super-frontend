import { createCookie } from 'react-router';

//
//

export const localeCookie = createCookie('locale', {
  maxAge: 60 * 60 * 24 * 365,
  sameSite: 'lax',
  path: '/',
});