import Blockquote from '@tiptap/extension-blockquote';
import Italic from '@tiptap/extension-italic';
import { OrderedList } from '@tiptap/extension-list';
import {
  Table,
  TableCell,
  TableHeader,
  TableRow,
} from '@tiptap/extension-table';

// Article structure the server sanitizer keeps. Without these nodes the editor
// drops tables, quotes and numbered lists on the first edit of an article.
export const articleExtensions = [
  Blockquote,
  Italic,
  OrderedList,
  Table.configure({ resizable: false }),
  TableRow,
  TableCell,
  TableHeader.extend({
    addAttributes() {
      return { ...this.parent?.(), scope: { default: null } };
    },
  }),
];

// The table node writes every row in <tbody> with layout attributes. Restore
// the semantic markup the article came with.
export const articleHtml = (html: string): string => {
  if (!html.includes('<table')) {
    return html;
  }

  const body = new DOMParser().parseFromString(html, 'text/html').body;
  body.querySelectorAll('table').forEach((table) => {
    table.removeAttribute('style');
    table.querySelectorAll('colgroup').forEach((group) => group.remove());
    table.querySelectorAll('th, td').forEach((cell) => {
      ['colspan', 'rowspan'].forEach((name) => {
        if (cell.getAttribute(name) === '1') {
          cell.removeAttribute(name);
        }
      });
      const only = cell.children.length === 1 ? cell.children[0] : null;
      if (only?.tagName === 'P') {
        cell.innerHTML = only.innerHTML;
      }
    });

    const first = table.querySelector('tr');
    if (
      first &&
      !table.querySelector('thead') &&
      first.children.length &&
      Array.from(first.children).every((cell) => cell.tagName === 'TH')
    ) {
      const head = table.ownerDocument.createElement('thead');
      head.appendChild(first);
      table.insertBefore(head, table.firstChild);
    }
  });
  return body.innerHTML;
};
