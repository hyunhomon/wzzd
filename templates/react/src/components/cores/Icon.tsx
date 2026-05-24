import styled from '@emotion/styled';
import { motion, type MotionProps } from 'framer-motion';
import * as icons from '@/assets/icons';

interface IconProps extends MotionProps {
  name?: keyof typeof icons;
  size?: number;
  colors?: string[];
  motions?: MotionProps[];
  tabIndex?: number;
}

const StyledIcon = styled(motion.svg)<IconProps>();

export const Icon = (props: IconProps) => {
  const paths = props.name ? icons[props.name] : [];

  return (
    <StyledIcon
      width={props.size}
      height={props.size}
      viewBox="0 0 24 24"
      {...props}
    >
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill={props.colors?.[i] ?? 'currentColor'}
          {...props.motions?.[i]}
        />
      ))}
    </StyledIcon>
  );
};
