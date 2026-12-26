import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'dist');

await mkdir(output, { recursive: true });
for (const source of ['index.html', 'manifest.webmanifest', 'css', 'js', 'assets']) {
  await cp(resolve(root, source), resolve(output, source), {
    recursive: true,
    filter: path => !path.endsWith('README.md'),
  });
}
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const preview = html.replace('<base href="/" />', '').replace(/(src|href)="\//g, '$1="');
await writeFile(resolve(output, 'luiz.html'), preview);
console.log('Site estático preparado em dist/');
