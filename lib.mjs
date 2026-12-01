import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export function esc(s = '') {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
export function attr(s = '') { return esc(s).replace(/\n/g, ' '); }

export function readJSON(p) { return JSON.parse(fs.readFileSync(p, 'utf8')); }
export function readText(p) { return fs.readFileSync(p, 'utf8'); }

export function ensureDir(p) { fs.mkdirSync(p, { recursive: true }); }
export function writeFile(p, content) { ensureDir(path.dirname(p)); fs.writeFileSync(p, content); }

export function hashOf(content) { return crypto.createHash('sha256').update(content).digest('hex').slice(0, 10); }

/** Parse simple YAML-frontmatter + markdown body (we only need flat scalars, strings, and arrays of strings). */
export function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  let key = null;
  for (const line of m[1].split('\n')) {
    if (!line.trim()) continue;
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
    if (kv) {
      key = kv[1];
      let val = kv[2].trim();
      if (val.startsWith('[') && val.endsWith(']')) {
        data[key] = val.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
      } else {
        data[key] = val.replace(/^["']|["']$/g, '');
      }
    }
  }
  return { data, body: m[2] };
}

export function slugDate(d) { return new Date(d + 'T00:00:00Z'); }
export function fmtDate(d) {
  return slugDate(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
export function isoDate(d) { return slugDate(d).toISOString(); }

export function walk(dir) {
  const out = [];
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) out.push(...walk(p)); else out.push(p);
  }
  return out;
}

export function fmtBytes(n) {
  if (n < 1024) return n + ' B';
  const u = ['KB', 'MB', 'GB']; let i = -1;
  do { n /= 1024; i++; } while (n >= 1024 && i < u.length - 1);
  return n.toFixed(n < 10 ? 1 : 0) + ' ' + u[i];
}
