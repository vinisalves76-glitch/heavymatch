import { readFile, writeFile, mkdir } from 'node:fs/promises';

const fingerprint = process.argv[2]?.toUpperCase();
if (!/^(?:[0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(fingerprint || '')) {
  throw new Error('Informe um SHA-256 público válido no formato AA:BB:… (32 pares).');
}
const dest = new URL('../../.well-known/assetlinks.json', import.meta.url);
let statements = [];
try { statements = JSON.parse(await readFile(dest, 'utf8')); }
catch (error) { if (error.code !== 'ENOENT') throw error; }
if (!Array.isArray(statements)) throw new Error('assetlinks.json existente não é uma lista; revise manualmente.');
const own = statements.find(x => x.target?.namespace === 'android_app' && x.target?.package_name === 'com.catira.app');
if (own) {
  own.relation = [...new Set([...(own.relation || []), 'delegate_permission/common.handle_all_urls'])];
  own.target.sha256_cert_fingerprints = [...new Set([...(own.target.sha256_cert_fingerprints || []), fingerprint])];
} else {
  statements.push({ relation: ['delegate_permission/common.handle_all_urls'], target: {
    namespace: 'android_app', package_name: 'com.catira.app', sha256_cert_fingerprints: [fingerprint]
  }});
}
await mkdir(new URL('../../.well-known/', import.meta.url), { recursive: true });
await writeFile(dest, JSON.stringify(statements, null, 2) + '\n');
console.log('Digital Asset Links preparado para revisão; nenhum deploy foi realizado.');
