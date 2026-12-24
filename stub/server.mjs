// A stand-in price server on this machine only. It serves the made-up hotel pages, answers the extension's questions with
// made-up prices, and writes down every request it gets.
import { createServer } from 'node:http';
import { readFileSync, appendFileSync } from 'node:fs';

const PORT = 47391;
const HERE = new URL('./', import.meta.url).pathname;
const ANSWERS = JSON.parse(readFileSync(`${HERE}answers.json`, 'utf8'));
const PAGE = readFileSync(`${HERE}hotel.html`, 'utf8');
const LOG = process.env.STUB_LOG || '/tmp/stub-requests.jsonl';

const page = (k) => {
  const h = ANSWERS[k];
  const money = (n) => n.toLocaleString('en-US');
  return PAGE.replaceAll('@@NAME@@', h.name).replaceAll('@@TOWN@@', h.town).replaceAll('@@STREET@@', h.street)
    .replaceAll('@@TOTAL@@', money(h.night * 2)).replaceAll('@@NIGHT@@', money(h.night)).replaceAll('@@TOTAL2@@', money(Math.round(h.night * 2.4)));
};
const plain = (title, text) => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title><body style="font:18px -apple-system,sans-serif;padding:40px"><p>${text}</p></body></html>`;
const send = (res, status, body, type = 'application/json') => {
  res.writeHead(status, {
    'Content-Type': type, 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
};

createServer((req, res) => {
  const u = new URL(req.url, `http://127.0.0.1:${PORT}`);
  let body = '';
  req.on('data', (c) => { body += c; });
  req.on('end', () => {
    const row = { t: new Date().toISOString().slice(11, 23), method: req.method, path: u.pathname, query: Object.fromEntries(u.searchParams) };
    if (body) { try { row.body = JSON.parse(body); } catch { row.body = body.slice(0, 400); } }
    if (u.pathname !== '/favicon.ico' && u.pathname !== '/ready') appendFileSync(LOG, JSON.stringify(row) + '\n');
    if (req.method === 'OPTIONS') return send(res, 204, '');
    const m = u.pathname.match(/^\/hotel\/(lower|match|none)$/);
    if (m) return send(res, 200, page(m[1]), 'text/html; charset=utf-8');
    if (u.pathname === '/ready') return send(res, 200, { ok: true });
    if (u.pathname === '/compare') {
      // each version of the extension gets the answer the real server gives that version (its number is xv)
      const asked = String(u.searchParams.get('hotel') || ''), xv = u.searchParams.get('xv');
      const k = Object.keys(ANSWERS).find((x) => asked.startsWith(ANSWERS[x].name));
      const a = k && ANSWERS[k].by[xv];
      appendFileSync(LOG, JSON.stringify({ t: new Date().toISOString().slice(11, 23), answered: a ? `${k} for version ${xv}` : 'no prices' }) + '\n');
      return setTimeout(() => (a ? send(res, 200, { ...a, checkedAt: new Date().toISOString() }) : send(res, 200, { none: true, reason: 'not_found' })), 900);
    }
    if (u.pathname === '/event') return send(res, 204, '');
    if (u.pathname === '/watch') return send(res, 200, { id: 'stand-in', watching: 300 });
    if (u.pathname === '/go') return send(res, 200, plain('Pressed', `Pressed: ${String(u.searchParams.get('s') || '').replace(/[<&]/g, '')}`), 'text/html; charset=utf-8');
    if (u.pathname === '/welcome') return send(res, 200, plain('Welcome', 'Stand-in for the page that opens after installing.'), 'text/html; charset=utf-8');
    if (u.pathname === '/words' || u.pathname.startsWith('/words/')) return send(res, 404, { error: 'not here' });
    return send(res, 200, plain('Stand-in', `Stand-in for ${u.pathname.replace(/[<&]/g, '')}`), 'text/html; charset=utf-8');
  });
}).listen(PORT, '127.0.0.1', () => console.log(`stand-in server on ${PORT}`));
