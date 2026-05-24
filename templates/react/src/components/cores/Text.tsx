import styled from '@emotion/styled';
import { motion, type MotionProps } from 'framer-motion';
import type { SizeProps, PositionProps, FontProps } from '@/schemas/style';
import { mapSizeProps, mapPositionProps, mapFontProps } from '@/utils/mapStyle';

interface TextProps extends SizeProps, PositionProps, FontProps, MotionProps {
  children?: React.ReactNode;
  tabIndex?: number;
}

const StyledText = styled(motion.span)<TextProps>(
  mapSizeProps,
  mapPositionProps,
  mapFontProps
);

export const Text = (props: TextProps) => {
  return <StyledText {...props}>{props.children}</StyledText>;
};
