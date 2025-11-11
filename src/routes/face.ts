import { Router } from 'express';
import { compareFaces } from '../utils/facepp';

const router = Router();

router.post('/compare', async (req, res) => {
  try {
    const { image_url, image_base64 } = req.body || {};
    if (!image_url) return res.status(400).json({ success: false, error: 'image_url is required' });
    if (!image_base64) return res.status(400).json({ success: false, error: 'image_base64 is required' });

    // sanitize base64: allow full data URL or raw base64
    let base64 = image_base64 as string;
    const idx = base64.indexOf('base64,');
    if (idx >= 0) base64 = base64.substring(idx + 7);

    const result = await compareFaces(image_url, base64);

    // Face++ returns confidence and thresholds. We'll forward useful bits.
    return res.json({ success: true, confidence: result.confidence, thresholds: result.thresholds, raw: result });
  } catch (err: any) {
    console.error('compare error', err?.response?.data || err.message || err);
    // if Face++ returned structured error, forward it
    if (err?.response?.data) return res.status(500).json({ success: false, error: err.response.data });
    return res.status(500).json({ success: false, error: err?.message || 'unknown error' });
  }
});

export default router;
