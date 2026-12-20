import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getMissingOgImages } from './lib/getMissingOgImages.mjs';
import { listAddedArchiveMarkdown } from './lib/listAddedArchiveMarkdown.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '../..');
const ZERO_SHA = /^0+$/;

const base = process.argv[2] || process.env.BASE_SHA || '';
const head = process.argv[3] || process.env.HEAD_SHA || 'HEAD';

if (!base || ZERO_SHA.test(base)) {
  console.log(
    '比較元のリビジョンがないため、追加記事のOG画像チェックをスキップします。',
  );
  process.exit(0);
}

const diff = execFileSync(
  'git',
  [
    'diff',
    '--name-status',
    '-z',
    '--find-renames',
    '--diff-filter=AR',
    base,
    head,
    '--',
    'src/archives',
  ],
  { cwd: ROOT, encoding: 'utf8' },
);

const added = listAddedArchiveMarkdown(diff);
if (added.length === 0) {
  console.log('src/archives に追加された記事はありません。');
  process.exit(0);
}

const pngExistsAtHead = (pngName) => {
  try {
    execFileSync(
      'git',
      ['cat-file', '-e', `${head}:public/og-images/${pngName}`],
      { cwd: ROOT, stdio: 'ignore' },
    );
    return true;
  } catch {
    return false;
  }
};

const ogImageFilenames = added
  .map((name) => name.replace(/\.md$/, '.png'))
  .filter(pngExistsAtHead);
const missing = getMissingOgImages(added, ogImageFilenames);

if (missing.length === 0) {
  console.log('追加された記事のOG画像は揃っています。');
  process.exit(0);
}

console.error('追加された記事に対応するOG画像がありません:');
for (const name of missing) {
  console.error(
    `  src/archives/${name} -> public/og-images/${name.replace(/\.md$/, '.png')}`,
  );
}
console.error(
  'npm run generateOgImage を実行して PNG をコミットしてください。',
);
process.exit(1);
