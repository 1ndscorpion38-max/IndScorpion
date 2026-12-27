const ALWAYS_BLOCKED_PATTERNS: RegExp[] = [
  /\/\.(?:env|git|hg|svn|htaccess|htpasswd|npmrc|ssh|aws|dockerenv)\b/i,
  /\.map$/i, // Source maps
  /\.env(\..+)?$/i,
  /^\/(server|vite\.config|tsconfig|package(-lock)?|bun\.lock|metadata|README)\b/i,
];

const PROD_ONLY_BLOCKED_PATTERNS: RegExp[] = [
  /\/\./, // Block all hidden files and folders in production
  /^\/node_modules(\/|$)/i,
  /^\/src\/(?!assets\/)/i, // Block raw source browsing outside public assets
];

export function isBlockedSensitivePath(rawPath: string, isProduction = true): boolean {
  let decoded = rawPath;
  try {
    decoded = decodeURIComponent(rawPath);
  } catch {
    return true;
  }

  if (decoded.includes('\0') || decoded.includes('..') || decoded.includes('\\')) {
    return true;
  }

  const normalized = decoded.startsWith('/') ? decoded : `/${decoded}`;
  if (ALWAYS_BLOCKED_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return true;
  }
  if (isProduction && PROD_ONLY_BLOCKED_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return true;
  }
  return false;
}

export function isPathInsideBase(baseDir: string, targetPath: string): boolean {
  const normalizedBase = baseDir.endsWith('/') ? baseDir : `${baseDir}/`;
  return targetPath === baseDir || targetPath.startsWith(normalizedBase);
}

export function isSafeMediaUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;

  if (trimmed.startsWith('//')) return false;
  if (trimmed.startsWith('/')) {
    return !trimmed.includes('..') && !trimmed.includes('\\');
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('#')) return true;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}
