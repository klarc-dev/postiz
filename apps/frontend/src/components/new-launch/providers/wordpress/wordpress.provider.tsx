'use client';

import { FC } from 'react';
import {
  PostComment,
  withProvider,
} from '@gitroom/frontend/components/new-launch/providers/high.order.provider';
import { Input } from '@gitroom/react/form/input';
import { Select } from '@gitroom/react/form/select';
import { useSettings } from '@gitroom/frontend/components/launches/helpers/use.values';
import { WordpressPostType } from '@gitroom/frontend/components/new-launch/providers/wordpress/wordpress.post.type';
import { WordpressTerms } from '@gitroom/frontend/components/new-launch/providers/wordpress/wordpress.terms';
import { MediaComponent } from '@gitroom/frontend/components/media/media.component';
import { WordpressDto } from '@gitroom/nestjs-libraries/dtos/posts/providers-settings/wordpress.dto';
import {
  WordpressAuthor,
  WordpressOptionalText,
  WordpressParent,
} from '@gitroom/frontend/components/new-launch/providers/wordpress/wordpress.extras';

import { WordpressVoxelFields } from '@gitroom/frontend/components/new-launch/providers/wordpress/wordpress.voxel';
import { WordpressPreview } from '@gitroom/frontend/components/new-launch/providers/wordpress/wordpress.preview';

const WordpressSettings: FC = () => {
  const form = useSettings();
  return (
    <>
      <Input label="Title" {...form.register('title')} />
      <WordpressPostType {...form.register('type')} />
      <Select label="Status" {...form.register('status', { value: 'publish' })}>
        <option value="publish">Publish</option>
        <option value="draft">Draft</option>
        <option value="pending">Pending</option>
        <option value="private">Private</option>
      </Select>
      <WordpressTerms
        label="Categories"
        func="categoriesList"
        {...form.register('categories')}
      />
      <WordpressTerms
        label="WordPress Tags"
        func="tagsList"
        {...form.register('tags')}
      />
      <MediaComponent
        label="Cover picture"
        description="Add a cover picture"
        {...form.register('main_image')}
      />
      <WordpressOptionalText
        name="slug"
        label="Slug (optional, replaces the generated one)"
        placeholder="mon-article"
      />
      <WordpressOptionalText
        name="excerpt"
        label="Excerpt (optional)"
        multiline
      />
      <WordpressParent name="parent" />
      <WordpressAuthor name="author" />
      <WordpressVoxelFields name="voxel_fields" />
    </>
  );
};
export default withProvider({
  postComment: PostComment.COMMENT,
  minimumCharacters: [],
  SettingsComponent: WordpressSettings,
  CustomPreviewComponent: WordpressPreview,
  dto: WordpressDto,
  maximumCharacters: 100000,
  inlineImages: true,
});
