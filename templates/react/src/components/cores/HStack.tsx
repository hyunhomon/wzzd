import styled from '@emotion/styled';
import { motion, type MotionProps } from 'framer-motion';
import type {
  SizeProps,
  SpaceProps,
  ShapeProps,
  PositionProps,
  DisplayProps,
  LayoutProps,
} from '@/schemas/style';
import {
  mapSizeProps,
  mapSpaceProps,
  mapShapeProps,
  mapPositionProps,
  mapDisplayProps,
  mapLayoutProps,
} from '@/utils/mapStyle';

interface HStackProps
  extends SizeProps,
    SpaceProps,
    ShapeProps,
    PositionProps,
    DisplayProps,
    LayoutProps,
    MotionProps {
  children?: React.ReactNode;
  tabIndex?: number;
}

const StyledHStack = styled(motion.div)<HStackProps>(
  mapSizeProps,
  mapSpaceProps,
  mapShapeProps,
  mapPositionProps,
  mapDisplayProps,
  mapLayoutProps
);

export const HStack = (props: HStackProps) => {
  return (
    <StyledHStack dir="r" {...props}>
      {props.children}
    </StyledHStack>
  );
};
