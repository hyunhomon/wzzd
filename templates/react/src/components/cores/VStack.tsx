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

interface VStackProps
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

const StyledVStack = styled(motion.div)<VStackProps>(
  mapSizeProps,
  mapSpaceProps,
  mapShapeProps,
  mapPositionProps,
  mapDisplayProps,
  mapLayoutProps
);

export const VStack = (props: VStackProps) => {
  return (
    <StyledVStack dir="c" {...props}>
      {props.children}
    </StyledVStack>
  );
};
