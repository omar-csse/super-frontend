import { redirect, createCookie } from 'react-router';
import { decodeJwt } from 'jose';
// import { createRemoteJWKSet, jwtVerify } from 'jose';

import { serverEnv } from '~/config/env.server';

//
//

// TODO: Switch back to jwtVerify + createRemoteJWKSet when server can reach login.microsoftonline.com
// const JWKS = createRemoteJWKSet(
//   new URL(`https://login.microsoftonline.com/${serverEnv.msalTenantId}/discovery/v2.0/keys`),
// );

//
//

export const tokenCookie = createCookie('auth_token', {
  httpOnly: true,
  secure: serverEnv.isProd,
  sameSite: 'strict',
  path: '/',
  maxAge: 60 * 60 * 8,
});

//
//

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

//
//

// TODO: Switch back to jwtVerify when server can reach login.microsoftonline.com
// export async function verifyToken(token: string): Promise<AuthUser> {
//   const { payload } = await jwtVerify(token, JWKS, {
//     issuer: `https://login.microsoftonline.com/${serverEnv.msalTenantId}/v2.0`,
//     audience: serverEnv.msalClientId,
//   });
//
//   return {
//     id: (payload.oid as string) || (payload.sub as string),
//     name: payload.name as string,
//     email: (payload.preferred_username as string) || (payload.email as string),
//   };
// }

export async function verifyToken(token: string): Promise<AuthUser> {
  const payload = decodeJwt(token);

  const expectedIssuer = `https://login.microsoftonline.com/${serverEnv.msalTenantId}/v2.0`;

  if (payload.iss !== expectedIssuer) {
    throw new Error(`Invalid issuer: ${payload.iss}`);
  }

  if (payload.aud !== serverEnv.msalClientId) {
    throw new Error(`Invalid audience: ${payload.aud}`);
  }

  if (payload.exp && payload.exp * 1000 < Date.now()) {
    throw new Error('Token expired');
  }

  return {
    id: (payload.oid as string) || (payload.sub as string),
    name: payload.name as string,
    email: (payload.preferred_username as string) || (payload.email as string),
  };
}

//
//

export async function requireAuth(request: Request): Promise<AuthUser> {
  const token = await tokenCookie.parse(request.headers.get('Cookie'));

  if (!token) throw redirect('/login');

  try {
    return await verifyToken(token);
  } catch {
    throw redirect('/login');
  }
}

//
//

export async function getOptionalAuth(request: Request): Promise<AuthUser | null> {
  const token = await tokenCookie.parse(request.headers.get('Cookie'));

  if (!token) return null;

  try {
    return await verifyToken(token);
  } catch {
    return null;
  }
}