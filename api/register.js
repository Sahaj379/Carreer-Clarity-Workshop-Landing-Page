export function validate(body) {
  if (!body || typeof body !== 'object') return false;
  const { name, email, stage, consent } = body;
  return typeof name === 'string' && name.trim().length >= 2 && name.trim().length <= 80 && typeof email === 'string' && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && ['Student','Early career','Career change'].includes(stage) && consent === true;
}
export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({error:'Method not allowed'});
  let body = req.body;
  try { if (typeof body === 'string') body = JSON.parse(body); } catch { return res.status(400).json({error:'Invalid JSON'}); }
  if (!validate(body)) return res.status(400).json({error:'Check registration fields'});
  return res.status(200).json({message:'Registration interest confirmed for this preview.'});
}
