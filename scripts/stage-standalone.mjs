import { cp } from 'node:fs/promises';

const standalone = '.next/standalone';

await Promise.all([
  cp('public', `${standalone}/public`, { recursive: true }),
  cp('.next/static', `${standalone}/.next/static`, { recursive: true }),
]);
