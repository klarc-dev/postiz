import { getSchema } from '@tiptap/core';
import Bold from '@tiptap/extension-bold';
import Document from '@tiptap/extension-document';
import Heading from '@tiptap/extension-heading';
import Link from '@tiptap/extension-link';
import { BulletList, ListItem } from '@tiptap/extension-list';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import { DOMParser as Parser, DOMSerializer } from '@tiptap/pm/model';
import { JSDOM } from 'jsdom';
import { articleExtensions, articleHtml } from './article.extensions';

const { window } = new JSDOM('<!doctype html><body></body>');
Object.assign(globalThis, {
  window,
  document: window.document,
  DOMParser: window.DOMParser,
});

const schema = getSchema([
  Document,
  Paragraph,
  Text,
  Bold,
  Link,
  Heading.configure({ levels: [1, 2, 3] }),
  BulletList,
  ListItem,
  ...articleExtensions,
]);

const edit = (html: string) => {
  const source = document.createElement('div');
  source.innerHTML = html;
  const target = document.createElement('div');
  target.appendChild(
    DOMSerializer.fromSchema(schema).serializeFragment(
      Parser.fromSchema(schema).parse(source).content
    )
  );
  return articleHtml(target.innerHTML);
};

describe('article editor', () => {
  it('keeps the table head, row headers and cell content', () => {
    const table =
      '<table><thead><tr><th scope="col">A</th><th scope="col">B</th></tr></thead>' +
      '<tbody><tr><th scope="row">C</th><td><strong>D</strong> e</td></tr></tbody></table>';
    expect(edit(table)).toBe(table);
  });

  it('does not invent a head for a table without one', () => {
    const table = '<table><tbody><tr><th>A</th><td>B</td></tr></tbody></table>';
    expect(edit(table)).toBe(table);
  });

  it('keeps callouts, numbered lists and emphasis', () => {
    const html = edit(
      '<blockquote><p><strong>Point :</strong> x</p><ul><li>a</li></ul></blockquote><ol><li>b</li></ol><p><em>c</em></p>'
    );
    expect(html).toContain('<blockquote><p><strong>Point :</strong> x</p><ul>');
    expect(html).toContain('<ol><li><p>b</p></li></ol>');
    expect(html).toContain('<em>c</em>');
  });

  it('is stable when the article is edited twice', () => {
    const once = edit('<table><tr><th>A</th></tr><tr><td>1</td></tr></table><ol><li>b</li></ol>');
    expect(edit(once)).toBe(once);
  });
});
