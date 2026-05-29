import { data, type ActionFunctionArgs } from 'react-router';

import { tokenCookie, verifyToken } from '~/server';

//
//

interface AuthSyncBody {
  token?: string;
}

//
//

export async function action({ request }: ActionFunctionArgs) {
  if (request.method !== 'POST') {
    return data({ error: 'Method not allowed' }, { status: 405 });
  }

  const contentType = request.headers.get('Content-Type') || '';

  if (!contentType.includes('application/json')) {
    return data({ error: 'Unsupported content type' }, { status: 415 });
  }

  const body = (await request.json().catch(() => null)) as AuthSyncBody | null;
  const token = body?.token;

  if (!token || typeof token !== 'string') {
    return data({ error: 'Missing token' }, { status: 400 });
  }

  try {
    const user = await verifyToken(token);

    return data(
      { user },
      {
        headers: {
          'Set-Cookie': await tokenCookie.serialize(token),
        },
      },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Token verification failed';

    console.error('[auth.sync] Token verification failed:', message);

    return data({ error: 'Authentication failed' }, { status: 401 });
  }
}