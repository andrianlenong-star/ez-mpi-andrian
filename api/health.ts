import {
  TTS_MODEL,
  getTtsMonitorSnapshot,
  sanitizeAndValidateGeminiApiKey,
} from '../src/utils/ttsServer.ts';
import {
  MPI_DEFAULT_TEXT_MODEL,
  getFullFreeTierAuditReport,
  getMpiMonitorSnapshot,
} from '../src/utils/mpiServer.ts';
import { FREE_TIER_TTS_MODELS } from '../src/utils/freeTierGuard.ts';
import {
  type VercelRequest,
  type VercelResponse,
  applyCorsHeaders,
  sendVercelJson,
} from '../src/utils/vercelHttp.ts';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  applyCorsHeaders(req, res);
  res.setHeader('Cache-Control', 'no-store, private');
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }
  const ttsMonitor = await getTtsMonitorSnapshot();
  const mpiMonitor = await getMpiMonitorSnapshot();
  sendVercelJson(res, 200, {
    ok: true,
    protected: false,
    authenticated: true,
    singleUserMode: false,
    model: TTS_MODEL,
    ttsModels: FREE_TIER_TTS_MODELS,
    mpiModel: MPI_DEFAULT_TEXT_MODEL,
    defaultIllustrationEngine: '3d_animated',
    hasApiKey: sanitizeAndValidateGeminiApiKey(process.env.GEMINI_API_KEY).ok,
    monitor: ttsMonitor,
    mpiMonitor,
    freeTierAudit: getFullFreeTierAuditReport(
      ttsMonitor.dailyRequestLimit,
      mpiMonitor.dailyRequestLimit,
    ),
  });
}
