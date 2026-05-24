import styled from '@emotion/styled';
import { motion, type MotionProps } from 'framer-motion';
import type {
  SizeProps,
  SpaceProps,
  ShapeProps,
  PositionProps,
  DisplayProps,
} from '@/schemas/style';
import {
  mapSizeProps,
  mapSpaceProps,
  mapShapeProps,
  mapPositionProps,
  mapDisplayProps,
} from '@/utils/mapStyle';

interface ZStackProps
  extends SizeProps,
    SpaceProps,
    ShapeProps,
    PositionProps,
    DisplayProps,
    MotionProps {
  children?: React.ReactNode;
  tabIndex?: number;
}

const StyledZStack = styled(motion.div)<ZStackProps>(
  mapSizeProps,
  mapSpaceProps,
  mapShapeProps,
  mapPositionProps,
  mapDisplayProps
);

export const ZStack = (props: ZStackProps) => {
  return <StyledZStack {...props}>{props.children}</StyledZStack>;
};
