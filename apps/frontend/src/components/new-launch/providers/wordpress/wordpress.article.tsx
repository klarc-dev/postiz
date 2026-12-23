import { FC } from 'react';

// Cover and heading of an article, as the reader will see them above the body.
export const WordpressArticleHead: FC<{ settings?: any }> = ({ settings }) => {
  const cover = settings?.main_image;
  const heading = settings?.voxel_fields?.h1 || settings?.title;

  return (
    <>
      {/^https?:\/\//i.test(cover?.path || '') && (
        <img
          src={cover.path}
          alt={cover.alt || ''}
          className="w-full rounded-[8px]"
        />
      )}
      {!!heading && (
        <h1 className="text-[24px] leading-[1.3] font-[700]">{heading}</h1>
      )}
    </>
  );
};
