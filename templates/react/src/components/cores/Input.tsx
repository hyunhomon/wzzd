import styled from '@emotion/styled';
import { motion, type MotionProps } from 'framer-motion';
import type {
  SizeProps,
  SpaceProps,
  ShapeProps,
  PositionProps,
  DisplayProps,
  FontProps,
} from '@/schemas/style';
import {
  mapSizeProps,
  mapSpaceProps,
  mapShapeProps,
  mapPositionProps,
  mapDisplayProps,
  mapFontProps,
} from '@/utils/mapStyle';

interface InputProps
  extends SizeProps,
    SpaceProps,
    ShapeProps,
    PositionProps,
    DisplayProps,
    FontProps,
    MotionProps {
  type?: 'text' | 'number' | 'search' | 'email' | 'url' | 'tel' | 'password';
  disabled?: boolean;
  readOnly?: boolean;

  value?: string;
  setValue?: (value: string) => void;
  hint?: string;
  hintColor?: string;

  tabIndex?: number;
}

const StyledInput = styled(motion.input)<InputProps>(
  mapSizeProps,
  mapSpaceProps,
  mapShapeProps,
  mapPositionProps,
  mapDisplayProps,
  mapFontProps,
  (props) => ({
    '::placeholder': { color: props.hintColor },
  })
);

export const Input = (props: InputProps) => {
  return (
    <StyledInput
      type="text"
      placeholder={props.hint}
      onChange={(e) => props.setValue?.(e.target.value)}
      {...props}
    />
  );
};
