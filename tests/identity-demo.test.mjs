import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Run the real renderers without starting navigation or the photo editor.
function loadRenderers() {
  const source = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  const boundary = source.indexOf('function navigate(');
  assert.ok(boundary > 0);
  const context = vm.createContext({
    document: { querySelector: () => ({ addEventListener() {} }) },
    localStorage: { getItem: () => null },
  });
  vm.runInContext(source.slice(0, boundary), context);
  return expression => vm.runInContext(expression, context);
}

test('all document pages carry an explicit, accessible demo mark', () => {
  const render = loadRenderers();
  for (const page of ['frontCard', 'reverseCard', 'supplementaryCard', 'qrCard']) {
    assert.match(render(`${page}()`), /class="document-demo-mark"[^>]*>DEMONSTRAÇÃO — SEM VALIDADE<\/span>/, page);
  }
});
