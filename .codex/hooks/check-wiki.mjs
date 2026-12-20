import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../../', import.meta.url));
const wiki = 'llm-wiki/wiki/';
const checks = [
  {
    code: /^src\/(?:renderer|shared|main\/utils)\//u,
    pages: ['specifications.md', 'architecture.md'],
  },
  {
    code: /^(?:src\/(?:preload|main\/ipc)\/|types\/electron\.d\.ts$)/u,
    pages: ['architecture.md'],
  },
  {
    code: /^(?:src\/main\/(?:index\.ts$|services\/)|package\.json$|electron\.vite\.config\.ts$|\.github\/workflows\/)/u,
    pages: ['architecture.md', 'decisions.md', 'pitfalls.md', 'verification.md'],
  },
];

function git(args) {
  try {
    return execFileSync('git', args, {
      cwd: repo,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 1000,
    });
  } catch {
    // The upstream may be unset, and this advisory check must not block the turn.
    return '';
  }
}

function checkWiki() {
  const input = JSON.parse(readFileSync(0, 'utf8'));
  if (input.stop_hook_active) return;

  const localFiles = [
    git(['diff', '--cached', '--no-renames', '--name-only', '-z', '--']),
    git(['diff', '--no-renames', '--name-only', '-z', '--']),
    git(['ls-files', '--others', '--exclude-standard', '-z']),
  ].join('');
  const unpushedFiles = git(['diff', '--no-renames', '--name-only', '-z', '@{upstream}...HEAD', '--']);
  let changed = localFiles + unpushedFiles;

  if (!changed && typeof input.last_assistant_message === 'string') {
    const head = git(['rev-parse', 'HEAD']).trim();
    const reported = input.last_assistant_message.match(/\b[0-9a-f]{7,40}\b/gi) ?? [];
    if (reported.some(hash => head.startsWith(hash.toLowerCase()))) {
      // Check a clean, pushed worktree only when the report identifies its current commit.
      changed = git(['diff-tree', '--root', '--no-commit-id', '--no-renames', '-r', '--name-only', '-z', 'HEAD']);
    }
  }

  const files = new Set(changed.split('\0').filter(Boolean));
  const codeFiles = [...files].filter(file => !/\.(?:test|spec)\.[cm]?[jt]sx?$/u.test(file));
  const candidates = checks.filter(({ code, pages }) =>
    codeFiles.some(file => code.test(file)) && !pages.some(page => files.has(wiki + page)));
  const suggestions = [...new Set(candidates.flatMap(({ pages }) => pages))];
  if (suggestions.length) {
    const pages = suggestions.map(page => wiki + page).join(', ');
    console.log(JSON.stringify({
      systemMessage: `코드와 관련된 Wiki 문서 수정이 감지되지 않았습니다. 동작이나 계약이 달라졌다면 다음 문서를 확인하세요. ${pages}`,
    }));
  }
}

try {
  checkWiki();
} catch {
  // Ignore input a host cannot provide for this optional reminder.
}
