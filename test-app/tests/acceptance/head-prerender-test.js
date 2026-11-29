import { module, test } from 'qunit';
import { setupApplicationTest } from 'ember-qunit';
import { visit } from '@ember/test-helpers';

const PRERENDERED_HEAD = `
  <meta name="ember-cli-head-start" content="" data-prerendered>
  <title data-prerendered>Prerendered title</title>
  <meta property="og:title" content="Prerendered title" data-prerendered>
  <meta name="referrer" content="unsafe-url" data-prerendered>
  <meta name="ember-cli-head-end" content="" data-prerendered>
`;

module('Acceptance | head after prerender', function (hooks) {
  setupApplicationTest(hooks);

  let originalTitle;

  hooks.beforeEach(function () {
    originalTitle = document.title;
    document.head.insertAdjacentHTML('beforeend', PRERENDERED_HEAD);
  });

  hooks.afterEach(function () {
    document.head
      .querySelectorAll('[data-prerendered]')
      .forEach((el) => el.remove());
    document.title = originalTitle;
  });

  test('booting in the browser replaces the prerendered head tags', async function (assert) {
    await visit('/release');

    assert.dom('meta[property="og:title"]', document.head).exists({ count: 1 });
    assert.dom('meta[name="referrer"]', document.head).exists({ count: 1 });
    assert
      .dom('meta[content="Prerendered title"]', document.head)
      .doesNotExist();
    assert.notStrictEqual(document.title, 'Prerendered title');
  });
});
