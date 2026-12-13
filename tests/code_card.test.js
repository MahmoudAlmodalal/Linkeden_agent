import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateCodeCard, codeCardHTML } from '../scripts/code_card.js';

const ok = { filename: 'a.py', language: 'python', caption: 'x', code: Array(8).fill('x = 1').join('\n') };

describe('code card', () => {
  it('accepts a valid snippet and rejects placeholders / long lines', () => {
    assert.deepEqual(validateCodeCard(ok), []);
    assert.ok(validateCodeCard({ ...ok, code: ok.code + '\n...' }).length);
    assert.ok(validateCodeCard({ ...ok, code: ok.code + '\n' + 'y'.repeat(60) }).length);
  });
  it('escapes HTML in code', () => {
    assert.match(codeCardHTML({ ...ok, code: 'a < b' }), /a &lt; b/);
  });
});

it('keeps markers inside Python strings apart from real comments', () => {
  const html = codeCardHTML({ ...ok, code: String.raw`label = "a\"#b" # note` });
  assert.ok(html.includes(String.raw`<i class="s">"a\"#b"</i>`));
  assert.ok(html.includes('<i class="c"># note</i>'));
});

it('handles SQL doubled quotes and highlights only the real comment', () => {
  const html = codeCardHTML({ ...ok, language: 'sql', code: "SELECT 'don''t -- split' AS msg -- note" });
  assert.ok(html.includes('<i class="k">SELECT</i>'));
  assert.ok(html.includes('<i class="s">\'don\'\'t -- split\'</i>'));
  assert.ok(html.includes('<i class="c">-- note</i>'));
});
