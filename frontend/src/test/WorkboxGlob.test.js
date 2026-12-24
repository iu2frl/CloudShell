import { mkdtemp, rmdir, unlink, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const pluginRequire = createRequire(require.resolve('vite-plugin-pwa'));
const { getManifest } = pluginRequire('workbox-build');

it('finds built HTML, JavaScript and CSS assets for the PWA', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'cloudshell-workbox-'));
  const files = ['index.html', 'app.js', 'style.css', 'notes.txt'];
  const created = [];
  try {
    for (const file of files) {
      await writeFile(join(directory, file), file);
      created.push(file);
    }
    const { manifestEntries, warnings } = await getManifest({
      globDirectory: directory,
      globPatterns: ['**/*.{js,wasm,css,html}'],
    });

    expect(warnings).toEqual([]);
    expect(manifestEntries.map((entry) => entry.url).sort())
      .toEqual(['app.js', 'index.html', 'style.css']);
  } finally {
    await Promise.all(created.map((file) => unlink(join(directory, file))));
    await rmdir(directory);
  }
});
