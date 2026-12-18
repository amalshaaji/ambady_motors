// Renders the React app to static HTML so search engines and no-JS visitors get the full page.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const { render } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`).href);
const templatePath = `${root}dist/index.html`;
const template = await readFile(templatePath, 'utf8');
if (!template.includes('<!--app-->')) throw new Error('dist/index.html is missing the <!--app--> marker');
await writeFile(templatePath, template.replace('<!--app-->', render()));
await rm(`${root}dist-ssr`, { recursive: true, force: true });
console.log('Pre-rendered dist/index.html');
