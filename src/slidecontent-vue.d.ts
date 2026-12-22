import type { DefineComponent, Plugin } from 'vue';

export interface SlideContentAnimation {
  /** Interval between slides in ms (default 6000). */
  time?: number;
  /** Direction of the automatic animation (default "next"). */
  direction?: 'next' | 'prev';
  /** Turn off the automatic animation. */
  disabled?: boolean;
}

export interface SlideContentProps {
  /** Accessible name of the slider (aria-label). */
  name?: string;
  /** Extra class for the root element. */
  type?: string;
  /** Show the previous/next buttons and the bullets. */
  nav?: boolean;
  animation?: SlideContentAnimation;
  border?: boolean;
  squared?: boolean;
  /** aria-label of the previous button (default "Previous slide"). */
  labelPrev?: string;
  /** aria-label of the next button (default "Next slide"). */
  labelNext?: string;
  /** aria-label prefix of the bullets (default "Go to slide"). */
  labelBullet?: string;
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
