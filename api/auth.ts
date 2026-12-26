import {
  type VercelRequest,
  type VercelResponse,
  applyCorsHeaders,
  sendVercelJson,
} from '../src/utils/vercelHttp.ts';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  applyCorsHeaders(req, res);
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method === 'GET' || req.method === 'POST') {
    sendVercelJson(res, 200, {
      ok: true,
      protected: false,
      authenticated: true,
      mode: 'open_access',
      singleUserMode: false,
      token: '',
    });
    return;
  }

  sendVercelJson(res, 405, {
    error: 'Method not allowed. Gunakan GET atau POST /api/auth.',
  });
}
