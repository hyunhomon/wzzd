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

interface ImageProps
  extends SizeProps,
    ShapeProps,
    PositionProps,
    DisplayProps,
    MediaProps,
    MotionProps {
  src?: string;
  alt?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
  tabIndex?: number;
}

const StyledImage = styled(motion.img)<ImageProps>(
  mapSizeProps,
  mapShapeProps,
  mapPositionProps,
  mapDisplayProps,
  mapMediaProps
);

export const Image = (props: ImageProps) => {
  return (
    <StyledImage
      alt=""
      width={props.w}
      height={props.h}
      decoding="async"
      loading="lazy"
      {...props}
    />
  );
};
