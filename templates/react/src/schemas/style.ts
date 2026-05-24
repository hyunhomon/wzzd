import type { CSSProperties as CSS } from 'react';

export type LayoutAlign =
  | 'tl'
  | 'tc'
  | 'tr'
  | 'cl'
  | 'c'
  | 'cr'
  | 'bl'
  | 'bc'
  | 'br';

export interface SizeProps {
  w?: CSS['width'];
  h?: CSS['height'];
  minw?: CSS['minWidth'];
  minh?: CSS['minHeight'];
  maxw?: CSS['maxWidth'];
  maxh?: CSS['maxHeight'];
  ratio?: CSS['aspectRatio'];
}

export interface SpaceProps {
  p?: CSS['padding'];
  ph?: CSS['paddingLeft'];
  pv?: CSS['paddingTop'];
  pt?: CSS['paddingTop'];
  pb?: CSS['paddingBottom'];
  pl?: CSS['paddingLeft'];
  pr?: CSS['paddingRight'];

  m?: CSS['margin'];
  mh?: CSS['marginLeft'];
  mv?: CSS['marginTop'];
  mt?: CSS['marginTop'];
  mb?: CSS['marginBottom'];
  ml?: CSS['marginLeft'];
  mr?: CSS['marginRight'];
}

export interface ShapeProps {
  r?: CSS['borderRadius'];
  rt?: CSS['borderTopLeftRadius'];
  rb?: CSS['borderBottomLeftRadius'];
  rtl?: CSS['borderTopLeftRadius'];
  rtr?: CSS['borderTopRightRadius'];
  rbl?: CSS['borderBottomLeftRadius'];
  rbr?: CSS['borderBottomRightRadius'];
}

export interface PositionProps {
  pos?: CSS['position'];
  dt?: CSS['top'];
  db?: CSS['bottom'];
  dl?: CSS['left'];
  dr?: CSS['right'];
  zIdx?: CSS['zIndex'];
}

export interface DisplayProps {
  bg?: CSS['backgroundColor'];
  op?: CSS['opacity'];
  shadow?: CSS['boxShadow'];
  filter?: CSS['filter'];

  vis?: CSS['visibility'];
  ovf?: CSS['overflow'];

  bw?: CSS['borderWidth'];
  bwt?: CSS['borderTopWidth'];
  bwb?: CSS['borderBottomWidth'];
  bwl?: CSS['borderLeftWidth'];
  bwr?: CSS['borderRightWidth'];
  bc?: CSS['borderColor'];
  bs?: CSS['borderStyle'];

  cursor?: CSS['cursor'];
}

export interface LayoutProps {
  dir?: 'r' | 'c';
  rvs?: boolean;
  align?: LayoutAlign;
  wrap?: boolean;
  gap?: CSS['gap'];

  fx?: CSS['flex'];
  fxb?: CSS['flexBasis'];
  fxg?: CSS['flexGrow'];
  fxs?: CSS['flexShrink'];
  ord?: CSS['order'];
}

export interface FontProps {
  font?: CSS['fontFamily'];
  scale?: CSS['fontSize'];
  weight?: CSS['fontWeight'];
  tilt?: CSS['fontStyle'];

  color?: CSS['color'];
  align?: CSS['textAlign'];
  lalign?: CSS['textAlignLast'];

  line?: CSS['lineHeight'];
  wgap?: CSS['wordSpacing'];
  lgap?: CSS['letterSpacing'];
  tab?: CSS['tabSize'];

  space?: CSS['whiteSpace'];
  wrap?: CSS['textWrap'];
  ovft?: CSS['textOverflow'];
  ovfw?: CSS['overflowWrap'];
  wb?: CSS['wordBreak'];
  lb?: CSS['lineBreak'];

  dir?: CSS['direction'];
  ori?: CSS['textOrientation'];
  wm?: CSS['writingMode'];

  transform?: CSS['textTransform'];
  decoration?: CSS['textDecoration'];
  emphasis?: CSS['textEmphasis'];

  caret?: CSS['caretColor'];
}

export interface MediaProps {
  objf?: CSS['objectFit'];
  objp?: CSS['objectPosition'];
}
