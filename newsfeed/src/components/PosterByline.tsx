import * as React from "react";
const {useRef} = React;
import Hovercard from './Hovercard';
import Image from "./Image";
import { graphql, useFragment, useQueryLoader } from "react-relay";
import { PosterBylineFragment$key } from "./__generated__/PosterBylineFragment.graphql";
import PosterDetailsHovercardContents, { PosterDetailsHovercardContentsQuery } from './PosterDetailsHovercardContents';
import type {PosterDetailsHovercardContentsQuery as HovercardQueryType} from './__generated__/PosterDetailsHovercardContentsQuery.graphql';

export type Props = {
  poster: PosterBylineFragment$key
};

const PosterBylineFragment = graphql`
  fragment PosterBylineFragment on Actor{
      id
      name
      profilePicture {
        ...ImageFragment
      }
  }
`;

export default function PosterByline({ poster }: Props): React.ReactElement {
  const data = useFragment(PosterBylineFragment,poster)
    const [
    hovercardQueryRef,
    loadHovercardQuery,
  ] = useQueryLoader<HovercardQueryType>(PosterDetailsHovercardContentsQuery);
   const hoverRef = useRef(null);

     function onBeginHover() {
    loadHovercardQuery({posterID: data.id});
  }

  if (poster == null) {
    return null;
  }
  return (
    <div className="byline"
      ref={hoverRef}>
      <Image
        image={data.profilePicture}
        width={60}
        height={60}
        className="byline__image"
      />
      <div className="byline__name">{data.name}</div>
        <Hovercard targetRef={hoverRef}
        onBeginHover={onBeginHover}
        >
        <PosterDetailsHovercardContents  queryRef={hovercardQueryRef}/>
      </Hovercard>
    </div>
  );
}
