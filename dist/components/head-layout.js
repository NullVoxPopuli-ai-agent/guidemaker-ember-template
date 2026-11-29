import Component from '@glimmer/component';
import { service } from '@ember/service';
import { getOwner } from '@ember/owner';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i } from 'decorator-transforms/runtime';

function isMarker(node, name) {
  return node.nodeType === 1 && node.getAttribute('name') === name;
}
/**
 * A prerendered page (prember, vite-ember-ssr) has the tags of the last render between
 * the two marker tags. The browser render adds its own, so remove the prerendered ones first.
 * The walk uses only the node API that SimpleDOM in FastBoot also has.
 *
 * @param {HTMLHeadElement} head
 */
function removePrerenderedHead(head) {
  let start = head.firstChild;
  while (start && !isMarker(start, 'ember-cli-head-start')) start = start.nextSibling;
  if (!start) return;
  let node = start;
  while (node) {
    let next = node.nextSibling;
    let end = isMarker(node, 'ember-cli-head-end');
    head.removeChild(node);
    if (end) return;
    node = next;
  }
}
/**
 * Renders the title, description, canonical url, and Open Graph and Twitter tags
 * of the current page into `<head>`, from guidemaker's head-data service.
 * The `-document` service is the document of the browser, and the one that FastBoot renders.
 */
class HeadLayout extends Component {
  static {
    g(this.prototype, "model", [service('head-data')]);
  }
  #model = (i(this, "model"), void 0);
  constructor(owner, args) {
    super(owner, args);
    removePrerenderedHead(this.head);
  }
  get head() {
    return getOwner(this).lookup('service:-document').head;
  }
  static {
    setComponentTemplate(precompileTemplate("\n    {{!-- template-lint-disable no-forbidden-elements --}}\n    {{#in-element this.head insertBefore=null}}\n      <meta name=\"ember-cli-head-start\" content />\n      {{#if this.model.title}}\n        <title>{{this.model.title}}</title>\n      {{/if}}\n\n      {{#if this.model.description}}\n        <meta name=\"description\" content={{this.model.description}} />\n      {{/if}}\n\n      <meta name=\"referrer\" content=\"unsafe-url\" />\n\n      {{#if this.model.canonical}}\n        <link rel=\"canonical\" href={{this.model.canonical}} />\n      {{else if this.model.url}}\n        <link rel=\"canonical\" href={{this.model.url}} />\n      {{/if}}\n\n      {{#if this.model.date}}\n        <meta property=\"article:published_time\" content={{this.model.date}} />\n      {{/if}}\n\n      {{#each this.model.tags as |tag|}}\n        <meta property=\"article:tag\" content={{tag}} />\n      {{/each}}\n\n      {{#if this.model.siteName}}\n        <meta property=\"og:site_name\" content={{this.model.siteName}} />\n      {{/if}}\n\n      {{#if this.model.articleTitle}}\n        <meta property=\"og:title\" content={{this.model.articleTitle}} />\n      {{else if this.model.title}}\n        <meta property=\"og:title\" content={{this.model.title}} />\n      {{/if}}\n\n      {{#if this.model.url}}\n        <meta property=\"og:url\" content={{this.model.url}} />\n      {{/if}}\n\n      {{#if this.model.description}}\n        <meta property=\"og:description\" content={{this.model.description}} />\n      {{/if}}\n\n      {{#if this.model.type}}\n        <meta property=\"og:type\" content={{this.model.type}} />\n      {{/if}}\n\n      {{#if this.model.imgSrc}}\n        <meta property=\"og:image\" content={{this.model.imgSrc}} />\n        <meta property=\"og:image:type\" content=\"image/png\" />\n        <meta property=\"og:image:width\" content=\"256\" />\n        <meta property=\"og:image:height\" content=\"256\" />\n      {{/if}}\n\n      <meta name=\"twitter:card\" content=\"summary\" />\n\n      {{#if this.model.twitterUsername}}\n        <meta name=\"twitter:site\" content={{this.model.twitterUsername}} />\n        <meta name=\"twitter:creator\" content={{this.model.twitterUsername}} />\n      {{/if}}\n\n      {{#if this.model.imgSrc}}\n        <meta name=\"twitter:image\" content={{this.model.imgSrc}} />\n      {{/if}}\n\n      {{#if this.model.articleTitle}}\n        <meta name=\"twitter:title\" content={{this.model.articleTitle}} />\n      {{else if this.model.title}}\n        <meta name=\"twitter:title\" content={{this.model.title}} />\n      {{/if}}\n\n      {{#if this.model.url}}\n        <meta name=\"twitter:url\" content={{this.model.url}} />\n      {{/if}}\n\n      {{#if this.model.description}}\n        <meta name=\"twitter:description\" content={{this.model.description}} />\n      {{/if}}\n\n      {{#if this.model.author}}\n        <meta name=\"twitter:label1\" content=\"Written by\" />\n        {{#if this.model.author.name}}\n          <meta name=\"twitter:data1\" content={{this.model.author.name}} />\n        {{else}}\n          <meta name=\"twitter:data1\" content={{this.model.author}} />\n        {{/if}}\n      {{/if}}\n\n      {{#if this.model.keywords}}\n        <meta name=\"twitter:label2\" content=\"Filed under\" />\n        <meta name=\"twitter:data2\" content={{this.model.keywords}} />\n      {{/if}}\n\n      {{#if this.model.jsonld}}\n        <script type=\"application/ld+json\">\n          {{this.model.jsonld}}\n        </script>\n      {{/if}}\n      <meta name=\"ember-cli-head-end\" content />\n    {{/in-element}}\n  ", {
      strictMode: true
    }), this);
  }
}

export { HeadLayout as default };
//# sourceMappingURL=head-layout.js.map
