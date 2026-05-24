import { css } from '@emotion/react';
import type {
  SizeProps,
  SpaceProps,
  ShapeProps,
  PositionProps,
  DisplayProps,
  LayoutProps,
  FontProps,
  MediaProps,
} from '@/schemas/style';

export const mapSizeProps = (props: SizeProps) =>
  css({
    width: props.w,
    height: props.h,
    minWidth: props.minw,
    minHeight: props.minh,
    maxWidth: props.maxw,
    maxHeight: props.maxh,
    aspectRatio: props.ratio,
  });

export const mapSpaceProps = (props: SpaceProps) =>
  css({
    padding: props.p,
    paddingTop: props.pv ?? props.pt,
    paddingBottom: props.pv ?? props.pb,
    paddingLeft: props.ph ?? props.pl,
    paddingRight: props.ph ?? props.pr,

    margin: props.m,
    marginTop: props.mv ?? props.mt,
    marginBottom: props.mv ?? props.mb,
    marginLeft: props.mh ?? props.ml,
    marginRight: props.mh ?? props.mr,
  });

export const mapShapeProps = (props: ShapeProps) =>
  css({
    borderRadius: props.r,
    borderTopLeftRadius: props.rt ?? props.rtl,
    borderTopRightRadius: props.rt ?? props.rtr,
    borderBottomLeftRadius: props.rb ?? props.rbl,
    borderBottomRightRadius: props.rb ?? props.rbr,
  });

export const mapPositionProps = (props: PositionProps) =>
  css({
    position: props.pos,
    top: props.dt,
    bottom: props.db,
    left: props.dl,
    right: props.dr,
    zIndex: props.zIdx,
  });

export const mapDisplayProps = (props: DisplayProps) =>
  css({
    backgroundColor: props.bg,
    opacity: props.op,
    boxShadow: props.shadow,
    filter: props.filter,

    visibility: props.vis,
    overflow: props.ovf,

    borderWidth: props.bw,
    borderTopWidth: props.bwt,
    borderBottomWidth: props.bwb,
    borderLeftWidth: props.bwl,
    borderRightWidth: props.bwr,
    borderColor: props.bc,
    borderStyle: props.bs,

    cursor: props.cursor,
  });

export const mapLayoutProps = (props: LayoutProps) =>
  css({
    display: 'flex',
    flexDirection: axes(props).dir,
    justifyContent: axes(props).main,
    alignItems: axes(props).cross,
    flexWrap: props.wrap ? 'wrap' : 'nowrap',
    gap: props.gap,

    flex: props.fx,
    flexBasis: props.fxb,
    flexGrow: props.fxg,
    flexShrink: props.fxs,
    order: props.ord,
  });

export const mapFontProps = (props: FontProps) =>
  css({
    fontFamily: props.font,
    fontSize: props.scale,
    fontWeight: props.weight,
    fontStyle: props.tilt,

    color: props.color,
    textAlign: props.align,
    textAlignLast: props.lalign,

    lineHeight: props.line,
    wordSpacing: props.wgap,
    letterSpacing: props.lgap,
    tabSize: props.tab,

    whiteSpace: props.space,
    textWrap: props.wrap,
    textOverflow: props.ovft,
    overflowWrap: props.ovfw,
    wordBreak: props.wb,
    lineBreak: props.lb,

    direction: props.dir,
    textOrientation: props.ori,
    writingMode: props.wm,

    textTransform: props.transform,
    textDecoration: props.decoration,
    textEmphasis: props.emphasis,

    caretColor: props.caret,
  });

export const mapMediaProps = (props: MediaProps) =>
  css({
    objectFit: props.objf,
    objectPosition: props.objp,
  });

const axes = (p: LayoutProps) => {
  const isRow = p.dir === 'r';
  const hasGap = p.gap !== undefined;
  const [main, cross] = LAYOUT_ALIGN[p.align ?? 'c'];

  return {
    dir: isRow
      ? p.rvs
        ? 'row-reverse'
        : 'row'
      : p.rvs
        ? 'column-reverse'
        : 'column',
    main: hasGap ? (isRow ? main : cross) : 'space-between',
    cross: isRow ? cross : main,
  } as const;
};

const LAYOUT_ALIGN = {
  tl: ['flex-start', 'flex-start'],
  tc: ['center', 'flex-start'],
  tr: ['flex-end', 'flex-start'],

  cl: ['flex-start', 'center'],
  c: ['center', 'center'],
  cr: ['flex-end', 'center'],

  bl: ['flex-start', 'flex-end'],
  bc: ['center', 'flex-end'],
  br: ['flex-end', 'flex-end'],
};
