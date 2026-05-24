import styled from '@emotion/styled';
import { motion, type MotionProps } from 'framer-motion';
import useMediaQuery from '@/hooks/useMediaQuery';
import type {
  SizeProps,
  SpaceProps,
  ShapeProps,
  DisplayProps,
  LayoutProps,
} from '@/schemas/style';
import {
  mapSizeProps,
  mapSpaceProps,
  mapShapeProps,
  mapDisplayProps,
  mapLayoutProps,
} from '@/utils/mapStyle';

interface PageProps
  extends SizeProps,
    SpaceProps,
    ShapeProps,
    DisplayProps,
    LayoutProps,
    MotionProps {
  mobile?: React.ReactNode;
  desktop?: React.ReactNode;
  breakpoint?: number;
}

const StyledPage = styled(motion.div)<PageProps>(
  mapSizeProps,
  mapSpaceProps,
  mapShapeProps,
  mapDisplayProps,
  mapLayoutProps,
);

export const Page = ({ breakpoint = 480, ...props }: PageProps) => {
  const isMobile = useMediaQuery(`(max-width: ${breakpoint}px)`);
  const content =
    (isMobile ? props.mobile : props.desktop) ?? props.mobile ?? props.desktop;

  return (
    <StyledPage
      w="100%"
      h="100%"
      {...props}
    >
      {content}
    </StyledPage>
  );
};
