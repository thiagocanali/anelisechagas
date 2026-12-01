const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
const css = read('src/style.css')
const header = read('src/components/HeaderSection.vue')

test('body does not force a minimum viewport width', () => {
  assert.doesNotMatch(css, /(?:^|\n)body\s*\{[^}]*min-width\s*:/)
})
test('navigation can wrap on narrow screens', () => {
  assert.match(header, /\.site-nav\s*\{[^}]*flex-wrap:\s*wrap/)
})
test('hero heading and primary action can reflow', () => {
  assert.match(header, /h1\s*\{[^}]*overflow-wrap:\s*anywhere/)
  assert.match(header, /\.header-cta\s*\{[^}]*min-height:\s*44px;[^}]*max-width:\s*100%/)
})
