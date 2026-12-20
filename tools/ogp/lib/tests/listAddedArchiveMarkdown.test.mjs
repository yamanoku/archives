import { describe, it } from 'node:test';
import * as assert from 'node:assert';
import { listAddedArchiveMarkdown } from '../listAddedArchiveMarkdown.mjs';

const joinNul = (records) => `${records.join('\0')}\0`;

describe('listAddedArchiveMarkdown', () => {
  it('追加とリネーム後の記事ファイル名だけを返す', () => {
    const diff = joinNul([
      'A',
      'src/archives/new-post.md',
      'M',
      'src/archives/edited.md',
      'R100',
      'src/archives/old.md',
      'src/archives/renamed.md',
      'A',
      'src/archives/nested/skip.md',
      'A',
      'README.md',
      'D',
      'src/archives/removed.md',
    ]);

    assert.deepStrictEqual(listAddedArchiveMarkdown(diff), [
      'new-post.md',
      'renamed.md',
    ]);
  });

  it('追加がなければ空配列を返す', () => {
    assert.deepStrictEqual(listAddedArchiveMarkdown(''), []);
  });
});
