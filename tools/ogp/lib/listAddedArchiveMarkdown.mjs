const ARCHIVE_MARKDOWN = /^src\/archives\/[^/]+\.md$/;

/**
 * `git diff --name-status -z` の出力から、追加・リネームされた記事ファイル名を取り出します。
 * `src/archives/` 直下の `.md` だけが対象です。
 *
 * @param {string} nameStatus - NUL 区切りの `--name-status -z` 出力
 * @returns {string[]} 記事のファイル名（`src/archives/` を除いたもの）
 */
export const listAddedArchiveMarkdown = (nameStatus) => {
  const records = nameStatus.split('\0').filter((part) => part.length > 0);
  const paths = [];

  for (let index = 0; index < records.length;) {
    const status = records[index];
    const isRename = status.startsWith('R') || status.startsWith('C');
    if (isRename) {
      const nextPath = records[index + 2];
      if (nextPath) paths.push(nextPath);
      index += 3;
      continue;
    }

    if (status.startsWith('A')) {
      const nextPath = records[index + 1];
      if (nextPath) paths.push(nextPath);
    }
    index += 2;
  }

  return paths
    .filter((filePath) => ARCHIVE_MARKDOWN.test(filePath))
    .map((filePath) => filePath.slice('src/archives/'.length));
};
