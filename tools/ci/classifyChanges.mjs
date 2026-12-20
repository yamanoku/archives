import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listAddedArchiveMarkdown } from '../ogp/lib/listAddedArchiveMarkdown.mjs';

const ARCHIVE_MARKDOWN = /^src\/archives\/[^/]+\.md$/;
const OG_IMAGE = /^public\/og-images\/[^/]+$/;

const GIT_STATUS = {
  added: 'A',
  modified: 'M',
  removed: 'D',
  renamed: 'R100',
  copied: 'C100',
  changed: 'M',
};

/**
 * 記事本文と、記事追加に付随する OG 画像。
 * この範囲だけの変更では build / test / typecheck を走らせない。
 *
 * @param {string} filePath
 * @returns {boolean}
 */
const isArticleAsset = (filePath) =>
  ARCHIVE_MARKDOWN.test(filePath) || OG_IMAGE.test(filePath);

/**
 * `gh api .../pulls/N/files` の TSV（status, filename, previous_filename）を読む。
 *
 * @param {string} tsv
 * @returns {{ status: string, filename: string, previousFilename: string }[]}
 */
export const parsePullRequestFilesTsv = (tsv) =>
  tsv
    .split('\n')
    .filter((line) => line.length > 0)
    .map((line) => {
      const [status = '', filename = '', previousFilename = ''] =
        line.split('\t');
      return { status, filename, previousFilename };
    });

/**
 * 追加記事の判定は OG 画像チェックと同じ `git diff --name-status -z` 形式に揃える。
 *
 * @param {{ status: string, filename: string, previousFilename: string }[]} files
 * @returns {string}
 */
export const toNameStatus = (files) => {
  const records = [];

  for (const file of files) {
    const gitStatus = GIT_STATUS[file.status];
    if (!gitStatus) continue;

    if (file.status === 'renamed' || file.status === 'copied') {
      records.push(gitStatus, file.previousFilename, file.filename);
      continue;
    }

    records.push(gitStatus, file.filename);
  }

  return records.length === 0 ? '' : `${records.join('\0')}\0`;
};

/**
 * プルリクエストの変更を、記事 Markdown 用チェックとそれ以外のチェックに分ける。
 *
 * @param {{ status: string, filename: string, previousFilename: string }[]} files
 * @returns {{ archives: boolean, others: boolean, addedArchives: boolean }}
 */
export const classifyPullRequestFiles = (files) => {
  let archives = false;
  let others = false;

  for (const file of files) {
    if (file.status === 'unchanged') continue;

    const isRename = file.status === 'renamed' || file.status === 'copied';
    if (file.status !== 'removed' && ARCHIVE_MARKDOWN.test(file.filename)) {
      archives = true;
    }

    const articleAssetOnly = isRename
      ? isArticleAsset(file.filename) && isArticleAsset(file.previousFilename)
      : isArticleAsset(file.filename);

    if (!articleAssetOnly) others = true;
  }

  return {
    archives,
    others,
    addedArchives: listAddedArchiveMarkdown(toNameStatus(files)).length > 0,
  };
};

/**
 * @param {{ archives: boolean, others: boolean, addedArchives: boolean }} result
 * @returns {string}
 */
export const toGithubOutput = (result) =>
  `archives=${result.archives}\nothers=${result.others}\nadded_archives=${result.addedArchives}\n`;

const isDirectRun = () => {
  const entry = process.argv[1];
  if (!entry) return false;
  return resolve(entry) === fileURLToPath(import.meta.url);
};

if (isDirectRun()) {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error('usage: node tools/ci/classifyChanges.mjs <pr-files.tsv>');
    process.exit(1);
  }

  const files = parsePullRequestFilesTsv(readFileSync(filePath, 'utf8'));
  process.stdout.write(toGithubOutput(classifyPullRequestFiles(files)));
}
