import type { DefineComponent, Plugin, Ref } from 'vue';

export interface SlideContentAnimation {
  /** Interval between slides in ms (default 6000). */
  time?: number;
  /** Direction of the automatic animation (default "next"). */
  direction?: 'next' | 'prev';
  /** Turn off the automatic animation. */
  disabled?: boolean;
}

/** Ready-made styles; "default" keeps the original look. */
export type SlideContentVariant = 'default' | 'dark' | 'minimal' | 'rounded' | 'glass';

export interface SlideContentProps {
  /** Accessible name of the slider (aria-label). */
  name?: string;
  /** Extra class for the root element. */
  type?: string;
  /** Show the previous/next buttons (and the bullets, unless `bullets` says otherwise). */
  nav?: boolean;
  /** Show the bullets; follows `nav` when not set. */
  bullets?: boolean;
  animation?: SlideContentAnimation;
  /** Go from the last slide back to the first (default true). */
  loop?: boolean;
  /** Pause the animation while the mouse is over the slider (default true). */
  pauseOnHover?: boolean;
  /** Change slides by dragging with mouse, pen or touch (default true). */
  swipe?: boolean;
  /** Change slides with the arrow keys when the focus is in the slider (default true). */
  keyboard?: boolean;
  /** Ready-made style (default "default"). */
  variant?: SlideContentVariant;
  /** Height: number in px or any CSS length (default 300px). */
  height?: number | string;
  border?: boolean;
  squared?: boolean;
  /** aria-label of the previous button (default "Previous slide"). */
  labelPrev?: string;
  /** aria-label of the next button (default "Next slide"). */
  labelNext?: string;
  /** aria-label prefix of the bullets (default "Go to slide"). */
  labelBullet?: string;
  /** Show a button that puts the slider in fullscreen (when the browser supports it). */
  fullscreen?: boolean;
  /** aria-label of the fullscreen button (default "Enter fullscreen"). */
  labelFullscreen?: string;
  /** aria-label of the fullscreen button in fullscreen (default "Exit fullscreen"). */
  labelExitFullscreen?: string;
  /** Index of the visible slide, after each change. */
  onChange?: (index: number) => void;
  /** True when the slider enters fullscreen, false when it leaves. */
  onFullscreenChange?: (fullscreen: boolean) => void;
}

/** Methods and state exposed through a template ref. */
export interface SlideContentExposed {
  prev(): boolean;
  next(): boolean;
  go(index: number): boolean;
  toggleFullscreen(): Promise<void>;
  activeIndex: Ref<number>;
  isFullscreen: Ref<boolean>;
}

export interface SlideItemProps {
  title?: string;
  img?: string;
  url?: string;
  target?: string;
  /** Starts as the visible slide. */
  actived?: boolean;
  /** Use the title only as the image alt text. */
  titleHidden?: boolean;
}

export declare const SlideContent: DefineComponent<SlideContentProps>;
export declare const SlideItem: DefineComponent<SlideItemProps>;

/** app.use(SlideContentVue) registers SlideContent and SlideItem globally. */
declare const SlideContentVue: Plugin;
export default SlideContentVue;
