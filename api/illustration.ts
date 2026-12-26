import { generateVectorIllustration } from '../src/utils/mpiServer.ts';
import {
  type VercelRequest,
  type VercelResponse,
  applyCorsHeaders,
  readVercelJsonBody,
  sendVercelJson,
} from '../src/utils/vercelHttp.ts';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  applyCorsHeaders(req, res);
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendVercelJson(res, 405, {
      error: 'Method not allowed. Gunakan POST /api/illustration.',
    });
    return;
  }

  const body = await readVercelJsonBody(req);
  const result = await generateVectorIllustration(body);
  sendVercelJson(res, result.status, result.payload);
}
