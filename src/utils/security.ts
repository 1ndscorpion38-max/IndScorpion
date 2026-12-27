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

export function getHttpsRedirectUrl(params: {
  isProduction: boolean;
  forwardedProto?: string;
  secure: boolean;
  hostname: string;
  originalUrl: string;
}): string | null {
  if (!params.isProduction) return null;

  const host = params.hostname.trim().toLowerCase();
  if (!host || host === 'localhost' || host === '127.0.0.1' || host === '::1') {
    return null;
  }

  // Guard against malformed or injected Host headers
  if (!/^[a-z0-9.-]+$/.test(host)) {
    return null;
  }

  const proto = params.forwardedProto
    ? params.forwardedProto.split(',')[0].trim().toLowerCase()
    : params.secure
    ? 'https'
    : 'http';

  if (proto !== 'http') {
    return null;
  }

  // Prevent protocol-relative open redirects (e.g. //evil.com)
  const safePath =
    params.originalUrl.startsWith('/') && !params.originalUrl.startsWith('//')
      ? params.originalUrl
      : '/';

  return `https://${host}${safePath}`;
}

