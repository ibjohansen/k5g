export function jsonResponse(data, { status = 200, origin = '*' } = {}) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': origin,
      'access-control-allow-methods': 'GET,POST,OPTIONS',
      'access-control-allow-headers': 'authorization,content-type',
    },
  });
}

export function routeRequest(request, env = {}) {
  const url = new URL(request.url);
  const origin = env.ALLOWED_ORIGIN || '*';

  if (request.method === 'OPTIONS') {
    return jsonResponse({ ok: true }, { origin });
  }

  if (url.pathname === '/health') {
    return jsonResponse({ ok: true, service: 'k5g-api' }, { origin });
  }

  if (url.pathname === '/private/sofie') {
    const authorization = request.headers.get('authorization');

    if (!authorization?.startsWith('Bearer ')) {
      return jsonResponse({ error: 'Missing bearer token' }, { status: 401, origin });
    }

    // TODO: Verifiser Firebase ID-token med Google public keys for reell bruk.
    return jsonResponse(
      {
        title: 'Privat Sofie-data',
        message: 'Denne responsen er en plassholder for et fremtidig autentisert API.',
      },
      { origin },
    );
  }

  return jsonResponse({ error: 'Not found' }, { status: 404, origin });
}

export default {
  fetch(request, env) {
    return routeRequest(request, env);
  },
};
