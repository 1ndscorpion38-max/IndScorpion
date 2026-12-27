import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getHttpsRedirectUrl,
  isBlockedSensitivePath,
  isPathInsideBase,
  isSafeHref,
  isSafeMediaUrl,
} from './security';

test('isBlockedSensitivePath blocks secrets, dotfiles, maps, and raw sources in prod', () => {
  assert.equal(isBlockedSensitivePath('/.env', true), true);
  assert.equal(isBlockedSensitivePath('/.git/config', true), true);
  assert.equal(isBlockedSensitivePath('/bundle.js.map', true), true);
  assert.equal(isBlockedSensitivePath('/package.json', true), true);
  assert.equal(isBlockedSensitivePath('/server.ts', true), true);
  assert.equal(isBlockedSensitivePath('/src/App.tsx', true), true);
  assert.equal(isBlockedSensitivePath('/../../etc/passwd', true), true);
  assert.equal(isBlockedSensitivePath('/%2e%2e/secret', true), true);
  assert.equal(isBlockedSensitivePath('/src/assets/images/hero.jpg', true), false);
});

test('isBlockedSensitivePath allows Vite dev module paths while blocking secrets', () => {
  assert.equal(isBlockedSensitivePath('/src/App.tsx', false), false);
  assert.equal(isBlockedSensitivePath('/node_modules/.vite/deps/react-dom_client.js', false), false);
  assert.equal(isBlockedSensitivePath('/node_modules/.vite/deps/react-dom_client.js', true), true);
  assert.equal(isBlockedSensitivePath('/.env', false), true);
  assert.equal(isBlockedSensitivePath('/.git/config', false), true);
  assert.equal(isBlockedSensitivePath('/server.ts', false), true);
  assert.equal(isBlockedSensitivePath('/package.json', false), true);
});

test('isPathInsideBase enforces strict directory boundary', () => {
  assert.equal(isPathInsideBase('/app/dist', '/app/dist/index.html'), true);
  assert.equal(isPathInsideBase('/app/dist', '/app/dist-other/secret'), false);
  assert.equal(isPathInsideBase('/app/dist', '/etc/passwd'), false);
});

test('isSafeMediaUrl rejects unsafe URI schemes and traversal', () => {
  assert.equal(isSafeMediaUrl('/src/assets/images/demo.jpg'), true);
  assert.equal(isSafeMediaUrl('https://example.com/image.jpg'), true);
  assert.equal(isSafeMediaUrl('javascript:alert(1)'), false);
  assert.equal(isSafeMediaUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeMediaUrl('//evil.com/x.jpg'), false);
  assert.equal(isSafeMediaUrl('/src/../secret.jpg'), false);
});

test('isSafeHref permits anchors, relative routes, https, and mailto only', () => {
  assert.equal(isSafeHref('#gallery'), true);
  assert.equal(isSafeHref('/overview'), true);
  assert.equal(isSafeHref('https://example.com'), true);
  assert.equal(isSafeHref('mailto:hello@example.com'), true);
  assert.equal(isSafeHref('javascript:alert(1)'), false);
  assert.equal(isSafeHref('http://insecure.example.com'), false);
});

test('getHttpsRedirectUrl redirects plain HTTP in production while skipping dev and localhost', () => {
  assert.equal(
    getHttpsRedirectUrl({
      isProduction: false,
      forwardedProto: 'http',
      secure: false,
      hostname: 'example.com',
      originalUrl: '/#documentation',
    }),
    null
  );
  assert.equal(
    getHttpsRedirectUrl({
      isProduction: true,
      forwardedProto: 'http',
      secure: false,
      hostname: 'localhost',
      originalUrl: '/',
    }),
    null
  );
  assert.equal(
    getHttpsRedirectUrl({
      isProduction: true,
      forwardedProto: 'https',
      secure: true,
      hostname: 'example.com',
      originalUrl: '/',
    }),
    null
  );
  assert.equal(
    getHttpsRedirectUrl({
      isProduction: true,
      forwardedProto: 'http',
      secure: false,
      hostname: 'example.com',
      originalUrl: '/docs',
    }),
    'https://example.com/docs'
  );
  assert.equal(
    getHttpsRedirectUrl({
      isProduction: true,
      forwardedProto: 'http',
      secure: false,
      hostname: 'example.com',
      originalUrl: '//evil.com/phish',
    }),
    'https://example.com/'
  );
});
