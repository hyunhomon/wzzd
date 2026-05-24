import styled from '@emotion/styled';
import { motion, type MotionProps } from 'framer-motion';
import type {
  SizeProps,
  ShapeProps,
  PositionProps,
  DisplayProps,
  MediaProps,
} from '@/schemas/style';
import {
  mapSizeProps,
  mapShapeProps,
  mapPositionProps,
  mapDisplayProps,
  mapMediaProps,
} from '@/utils/mapStyle';

interface VideoProps
  extends SizeProps,
    ShapeProps,
    PositionProps,
    DisplayProps,
    MediaProps,
    MotionProps {
  src?: string;
  poster?: string;
  autoPlay?: boolean;
  controls?: boolean;
  loop?: boolean;
  muted?: boolean;
  tabIndex?: number;
}

const StyledVideo = styled(motion.video)<VideoProps>(
  mapSizeProps,
  mapShapeProps,
  mapPositionProps,
  mapDisplayProps,
  mapMediaProps
);

export const Video = (props: VideoProps) => {
  return (
    <StyledVideo
      width={props.w}
      height={props.h}
      preload="metadata"
      playsInline
      {...props}
    />
  );
};
