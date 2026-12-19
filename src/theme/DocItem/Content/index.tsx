import React from 'react';
import Content from '@theme-original/DocItem/Content';
import type ContentType from '@theme/DocItem/Content';
import type {WrapperProps} from '@docusaurus/types';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Narration from '@site/src/components/Narration';
import narration from '@site/src/data/narration';

type Props = WrapperProps<typeof ContentType>;

// Adds the "Listen to this page" player above pages that have a recording.
// Doc ids are the same in English and Arabic, so both locales get it.
export default function ContentWrapper(props: Props): React.ReactElement {
  const {metadata} = useDoc();
  const n = narration[metadata.id];
  return (
    <>
      {n && <Narration src={`/audio/narration/${n.file}.mp3`} seconds={n.seconds} />}
      <Content {...props} />
    </>
  );
}
