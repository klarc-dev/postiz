'use client';

import { FC } from 'react';
import { useWatch } from 'react-hook-form';
import { useIntegration } from '@gitroom/frontend/components/launches/helpers/use.integration';
import { useSettings } from '@gitroom/frontend/components/launches/helpers/use.values';
import { WordpressArticleHead } from '@gitroom/frontend/components/new-launch/providers/wordpress/wordpress.article';
import { sanitizePostContent } from '@gitroom/helpers/utils/sanitize.post.content';

// An article, not a social post: cover, heading and the formatted body.
export const WordpressPreview: FC<{ maximumCharacters?: number }> = () => {
  const { value } = useIntegration();
  const { control } = useSettings();
  const [title, main_image, voxel_fields] = useWatch({
    control,
    name: ['title', 'main_image', 'voxel_fields'],
  });

  return (
    <article className="article-preview w-full p-[15px] flex flex-col gap-[12px] text-[14px] leading-[22px] break-words">
      <WordpressArticleHead settings={{ title, main_image, voxel_fields }} />
      <div
        dir="auto"
        className="preview"
        dangerouslySetInnerHTML={{
          __html: sanitizePostContent(value?.[0]?.content),
        }}
      />
    </article>
  );
};
