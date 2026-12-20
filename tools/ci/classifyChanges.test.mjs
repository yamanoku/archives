import { describe, it } from 'node:test';
import * as assert from 'node:assert';
import {
  classifyPullRequestFiles,
  parsePullRequestFilesTsv,
  toGithubOutput,
} from './classifyChanges.mjs';

const file = (status, filename, previousFilename = '') => ({
  status,
  filename,
  previousFilename,
});

describe('classifyPullRequestFiles', () => {
  it('記事の追加と OG 画像だけなら記事チェックだけを走らせる', () => {
    assert.deepStrictEqual(
      classifyPullRequestFiles([
        file('added', 'src/archives/new-post.md'),
        file('added', 'public/og-images/new-post.png'),
      ]),
      { archives: true, others: false, addedArchives: true },
    );
  });

  it('記事の修正だけでは OG 画像チェックを走らせない', () => {
    assert.deepStrictEqual(
      classifyPullRequestFiles([file('modified', 'src/archives/edited.md')]),
      { archives: true, others: false, addedArchives: false },
    );
  });

  it('記事のリネームは追加記事として OG 画像チェックの対象にする', () => {
    assert.deepStrictEqual(
      classifyPullRequestFiles([
        file('renamed', 'src/archives/renamed.md', 'src/archives/old.md'),
      ]),
      { archives: true, others: false, addedArchives: true },
    );
  });

  it('記事以外の変更では記事用 Prettier を走らせない', () => {
    assert.deepStrictEqual(
      classifyPullRequestFiles([
        file('modified', 'package.json'),
        file('modified', 'README.md'),
      ]),
      { archives: false, others: true, addedArchives: false },
    );
  });

  it('記事とコードの両方を変えたときは両方走らせる', () => {
    assert.deepStrictEqual(
      classifyPullRequestFiles([
        file('added', 'src/archives/new-post.md'),
        file('modified', 'theme/layouts/article.tsx'),
      ]),
      { archives: true, others: true, addedArchives: true },
    );
  });

  it('記事の削除だけ、または OG 画像だけの差し替えではチェックを走らせない', () => {
    assert.deepStrictEqual(
      classifyPullRequestFiles([
        file('removed', 'src/archives/removed.md'),
        file('modified', 'public/og-images/existing.png'),
      ]),
      { archives: false, others: false, addedArchives: false },
    );
  });

  it('src/archives 直下でない Markdown は記事追加として扱わない', () => {
    assert.deepStrictEqual(
      classifyPullRequestFiles([file('added', 'src/archives/nested/skip.md')]),
      { archives: false, others: true, addedArchives: false },
    );
  });

  it('記事から記事以外へのリネームはコード側の変更として扱う', () => {
    assert.deepStrictEqual(
      classifyPullRequestFiles([
        file('renamed', 'README.md', 'src/archives/old.md'),
      ]),
      { archives: false, others: true, addedArchives: false },
    );
  });
});

describe('parsePullRequestFilesTsv', () => {
  it('status, filename, previous_filename を読む', () => {
    assert.deepStrictEqual(
      parsePullRequestFilesTsv(
        'added\tsrc/archives/new-post.md\t\nrenamed\tsrc/archives/renamed.md\tsrc/archives/old.md\n',
      ),
      [
        file('added', 'src/archives/new-post.md'),
        file('renamed', 'src/archives/renamed.md', 'src/archives/old.md'),
      ],
    );
  });
});

describe('toGithubOutput', () => {
  it('ジョブの if が読めるキーを出す', () => {
    assert.strictEqual(
      toGithubOutput({ archives: true, others: false, addedArchives: true }),
      'archives=true\nothers=false\nadded_archives=true\n',
    );
  });
});
