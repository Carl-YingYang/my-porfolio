/**
 * Unit tests for the O.M.N.I. chat API handler (api/chat.ts).
 *
 * The handler is bundled with esbuild (available as a Vite dependency) and
 * executed with a mocked global fetch — no network access and no real API
 * key required. Covers: successful responses, missing API key, invalid
 * requests, provider errors, invalid provider payloads, timeouts, and
 * network failures. Also asserts the request goes to the correct Groq
 * endpoint with a server-side Bearer header and the configured model.
 *
 * Run: npm run test:api
 */
import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { test, beforeEach, after } from 'node:test';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(here, '..');

// --- Bundle api/chat.ts (rewriting the '../src/server/knowledge.js' specifier to .ts) ---
const outDir = await mkdtemp(join(tmpdir(), 'omni-chat-api-'));
const bundlePath = join(outDir, 'chat-api.mjs');

await build({
  entryPoints: [join(repoRoot, 'api/chat.ts')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: bundlePath,
  plugins: [
    {
      name: 'knowledge-ts',
      setup(buildApi) {
        buildApi.onResolve({ filter: /knowledge\.js$/ }, (args) => ({
          // Relative specifier (e.g. '../src/server/knowledge.js') resolved
          // against the importer dir, with the .js extension swapped to .ts.
          path: join(dirname(args.importer), args.path).replace(/\.js$/, '.ts'),
        }));
      },
    },
  ],
});

// pathToFileURL is required for Windows: a raw `C:\...` absolute path is an
// invalid ESM specifier (ERR_UNSUPPORTED_ESM_URL_SCHEME), while a file:// URL
// works on every platform.
const { default: handler } = await import(pathToFileURL(bundlePath).href);

// --- Mock helpers ---
const REAL_GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

function mockRes() {
  const captured = { statusCode: null, body: null };
  return {
    captured,
    status(code) {
      captured.statusCode = code;
      return { json(data) { captured.body = data; } };
    },
  };
}

let lastFetchCall = null;
const originalFetch = globalThis.fetch;

function mockFetchOnce(impl) {
  lastFetchCall = null;
  globalThis.fetch = async (url, options) => {
    lastFetchCall = { url: String(url), options };
    return impl();
  };
}

beforeEach(() => {
  process.env.GROQ_API_KEY = 'test-groq-key-abc123';
  process.env.GROQ_MODEL = 'openai/test-model-1';
  globalThis.fetch = originalFetch;
});

after(async () => {
  globalThis.fetch = originalFetch;
  delete process.env.GROQ_API_KEY;
  delete process.env.GROQ_MODEL;
  await rm(outDir, { recursive: true, force: true });
});

function groqOk(replyText) {
  return () =>
    new Response(
      JSON.stringify({ choices: [{ message: { role: 'assistant', content: replyText } }] }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
}

// --- Tests ---
test('GET request is rejected with 405', async () => {
  const res = mockRes();
  await handler({ method: 'GET' }, res);
  assert.equal(res.captured.statusCode, 405);
  assert.equal(res.captured.body.error, 'Method not allowed');
});

test('POST without a message is rejected with 400', async () => {
  const res = mockRes();
  await handler({ method: 'POST', body: {} }, res);
  assert.equal(res.captured.statusCode, 400);
  assert.equal(res.captured.body.error, 'Message is required');
});

test('POST with a non-string body is rejected with 400', async () => {
  const res = mockRes();
  await handler({ method: 'POST', body: undefined }, res);
  assert.equal(res.captured.statusCode, 400);
});

test('missing GROQ_API_KEY returns 500 and never calls the provider', async () => {
  delete process.env.GROQ_API_KEY;
  let providerCalled = false;
  globalThis.fetch = async () => {
    providerCalled = true;
    return groqOk('hi')();
  };
  const res = mockRes();
  await handler({ method: 'POST', body: { message: 'Hi' } }, res);
  assert.equal(res.captured.statusCode, 500);
  assert.match(res.captured.body.error, /not configured/i);
  assert.equal(providerCalled, false, 'must not attempt a provider call without a key');
});

test('successful Groq response returns 200 with the assistant reply', async () => {
  mockFetchOnce(groqOk('Lex-Simple is a legal literacy app.'));
  const res = mockRes();
  await handler({ method: 'POST', body: { message: 'What is Lex-Simple?' } }, res);

  assert.equal(res.captured.statusCode, 200);
  assert.equal(res.captured.body.reply, 'Lex-Simple is a legal literacy app.');

  // Request contract with Groq
  assert.equal(lastFetchCall.url, REAL_GROQ_URL);
  assert.equal(lastFetchCall.options.method, 'POST');
  assert.equal(
    lastFetchCall.options.headers.Authorization,
    'Bearer test-groq-key-abc123',
    'API key must be sent as a server-side Bearer header'
  );
  const payload = JSON.parse(lastFetchCall.options.body);
  assert.equal(payload.model, 'openai/test-model-1', 'GROQ_MODEL must be used');
  assert.equal(payload.messages[0].role, 'system');
  assert.match(payload.messages[0].content, /O\.M\.N\.I\./);
  assert.match(payload.messages[0].content, /KNOWLEDGE BASE:/);
  assert.equal(payload.messages[1].role, 'user');
  assert.match(payload.messages[1].content, /What is Lex-Simple\?/);
});

test('GROQ_MODEL falls back to openai/gpt-oss-20b when unset', async () => {
  delete process.env.GROQ_MODEL;
  mockFetchOnce(groqOk('ok'));
  const res = mockRes();
  await handler({ method: 'POST', body: { message: 'Hi' } }, res);

  assert.equal(res.captured.statusCode, 200);
  const payload = JSON.parse(lastFetchCall.options.body);
  assert.equal(payload.model, 'openai/gpt-oss-20b');
});

test('provider HTTP error returns 502', async () => {
  mockFetchOnce(() => new Response('{"error":{"message":"rate limited"}}', { status: 429 }));
  const res = mockRes();
  await handler({ method: 'POST', body: { message: 'Hi' } }, res);
  assert.equal(res.captured.statusCode, 502);
  assert.match(res.captured.body.error, /provider error/i);
});

test('invalid provider payload (no choices) returns 502', async () => {
  mockFetchOnce(() => new Response(JSON.stringify({ ok: true, unexpected: true }), { status: 200 }));
  const res = mockRes();
  await handler({ method: 'POST', body: { message: 'Hi' } }, res);
  assert.equal(res.captured.statusCode, 502);
  assert.match(res.captured.body.error, /Invalid AI provider response/i);
});

test('non-JSON provider body returns 502', async () => {
  mockFetchOnce(() => new Response('<html>gateway</html>', { status: 200 }));
  const res = mockRes();
  await handler({ method: 'POST', body: { message: 'Hi' } }, res);
  assert.equal(res.captured.statusCode, 502);
});

test('timeout rejection returns 504', async () => {
  mockFetchOnce(() => {
    const err = new DOMException('The operation timed out.', 'TimeoutError');
    throw err;
  });
  const res = mockRes();
  await handler({ method: 'POST', body: { message: 'Hi' } }, res);
  assert.equal(res.captured.statusCode, 504);
  assert.match(res.captured.body.error, /timeout/i);
});

test('abort rejection (AbortError) returns 504', async () => {
  mockFetchOnce(() => {
    throw new DOMException('This operation was aborted', 'AbortError');
  });
  const res = mockRes();
  await handler({ method: 'POST', body: { message: 'Hi' } }, res);
  assert.equal(res.captured.statusCode, 504);
});

test('network failure returns 502', async () => {
  mockFetchOnce(() => {
    throw new TypeError('fetch failed');
  });
  const res = mockRes();
  await handler({ method: 'POST', body: { message: 'Hi' } }, res);
  assert.equal(res.captured.statusCode, 502);
  assert.match(res.captured.body.error, /unreachable/i);
});
