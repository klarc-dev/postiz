/** @jest-environment node */
import { describe, expect, it, jest } from '@jest/globals';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { FormProvider, useForm } from 'react-hook-form';
import { WordpressArticleHead } from './wordpress.article';
import { WordpressPreview } from './wordpress.preview';
import { WordpressParent } from './wordpress.extras';

let content = '';
jest.mock(
  '@gitroom/frontend/components/launches/helpers/use.custom.provider.function',
  () => ({ useCustomProviderFunction: () => ({}) })
);
jest.mock('@gitroom/frontend/components/launches/helpers/use.values', () => ({
  useSettings: () => require('react-hook-form').useFormContext(),
}));
jest.mock(
  '@gitroom/frontend/components/launches/helpers/use.integration',
  () => ({ useIntegration: () => ({ value: [{ content }] }) })
);

const settings = {
  title: 'SEO title',
  main_image: { id: 'c', path: 'https://cdn.example.com/c.webp', alt: 'Cover' },
  voxel_fields: { h1: 'Article heading' },
};
const Preview = () => (
  <FormProvider {...useForm({ defaultValues: settings })}>
    <WordpressPreview />
  </FormProvider>
);

describe('WordPress preview', () => {
  it('shows the cover, the heading and the formatted article', () => {
    content =
      '<h2>Part</h2><table><tbody><tr><td>A</td></tr></tbody></table><p><a href="/page">link</a></p><img src="https://cdn.example.com/i.webp" alt="Info">';
    const html = renderToStaticMarkup(<Preview />);
    expect(html).toContain('src="https://cdn.example.com/c.webp" alt="Cover"');
    expect(html).toContain('Article heading</h1>');
    expect(html).not.toContain('SEO title');
    for (const part of ['<h2>Part</h2>', '<td>A</td>', '<a href="/page">link</a>', 'alt="Info"']) {
      expect(html).toContain(part);
    }
  });

  it('never renders active content', () => {
    content = '<p onclick="x()">a</p><script>x()</script>';
    const html = renderToStaticMarkup(<Preview />);
    expect(html).not.toMatch(/onclick|<script/);
  });

  it('falls back to the title and skips a missing or unsafe cover', () => {
    const html = renderToStaticMarkup(
      <WordpressArticleHead
        settings={{ title: 'SEO title', main_image: { path: 'javascript:x' } }}
      />
    );
    expect(html).toContain('SEO title</h1>');
    expect(html).not.toContain('<img');
    expect(renderToStaticMarkup(<WordpressArticleHead />)).toBe('');
  });

  it('shows the parent page the draft already has', () => {
    const Parent = () => (
      <FormProvider {...useForm({ defaultValues: { parent: 7270 } })}>
        <WordpressParent name="parent" />
      </FormProvider>
    );
    expect(renderToStaticMarkup(<Parent />)).toContain('value="7270"');
  });
});
