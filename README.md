# slidecontent-vue

Content slider component for Vue 3: navigation buttons, bullets, swipe (mouse, pen or touch) and automatic animation.

<a href="https://slidecontent-vuejs.web.app" target="_blank">Live Preview</a>

Install
```bash
npm install slidecontent-vue
```

## Compatibility

| slidecontent-vue | Vue |
| --- | --- |
| 2.x | 3.4.x / 3.5.x (SSR-safe, e.g. Nuxt) |

No other runtime dependency: the styles are injected by the bundle.

Development (this repository) requires Node.js `^22.22.3 || ^24.15.0`.

Usage basic
```vue
<script setup>
import { SlideContent, SlideItem } from 'slidecontent-vue';
</script>

<template>
  <SlideContent name="My slides" :nav="true">
    <SlideItem title="First" img="/first.jpg" actived />
    <SlideItem title="Second" img="/second.jpg" />
  </SlideContent>
</template>
```

Or register both components globally
```js
import { createApp } from 'vue';
import SlideContentVue from 'slidecontent-vue';
import App from './App.vue';

createApp(App).use(SlideContentVue).mount('#app');
```

## `SlideContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | | Accessible name of the slider (`aria-label`) |
| `nav` | `boolean` | `false` | Show the previous/next buttons (and the bullets) |
| `bullets` | `boolean` | same as `nav` | Show the bullets |
| `animation` | `{ time?, direction?, disabled? }` | `{ time: 6000, direction: 'next' }` | Automatic animation: interval in ms, `'next'` or `'prev'`, or `disabled: true` |
| `loop` | `boolean` | `true` | Go from the last slide back to the first; without it the arrows stop at the ends and the animation stops at the last slide |
| `pauseOnHover` | `boolean` | `true` | Pause the animation while the mouse is over the slider |
| `swipe` | `boolean` | `true` | Change slides by dragging with mouse, pen or touch |
| `keyboard` | `boolean` | `true` | Change slides with the ← → keys when the focus is in the slider |
| `height` | `number \| string` | `300px` | Height of the slider (number in px or any CSS length) |
| `variant` | `'default' \| 'dark' \| 'minimal' \| 'rounded' \| 'glass'` | `'default'` | Ready-made style |
| `border` | `boolean` | `false` | Border and shadow around the slider |
| `squared` | `boolean` | `false` | Square corners |
| `type` | `string` | | Extra class for the root element |
| `labelPrev` | `string` | `'Previous slide'` | `aria-label` of the previous button |
| `labelNext` | `string` | `'Next slide'` | `aria-label` of the next button |
| `labelBullet` | `string` | `'Go to slide'` | `aria-label` prefix of the bullets (`Go to slide 1`) |
| `fullscreen` | `boolean` | `false` | Show a button that puts the slider in fullscreen (hidden when the browser has no Fullscreen API, e.g. iPhone) |
| `labelFullscreen` | `string` | `'Enter fullscreen'` | `aria-label` of the fullscreen button |
| `labelExitFullscreen` | `string` | `'Exit fullscreen'` | `aria-label` of the fullscreen button in fullscreen |

Events:
- `change`: index of the visible slide.
- `fullscreen-change`: `true` when the slider enters fullscreen, `false` when it leaves.

Through a template ref: `prev()`, `next()`, `go(index)`, `toggleFullscreen()`, `activeIndex` and `isFullscreen`.

## `SlideItem` props

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `string` | Title over the image, also its alt text |
| `img` | `string` | Image URL |
| `url` | `string` | Makes the slide a link (only relative, `http`, `https`, `mailto` and `tel` URLs) |
| `target` | `string` | Link target (`_blank` adds `rel="noopener noreferrer"`) |
| `actived` | `boolean` | Starts as the visible slide (the `actived` class also works) |
| `titleHidden` | `boolean` | Hide the title, keeping it as alt text |

## Styles

Ready-made styles with the `variant` prop:

| Variant | Look |
| --- | --- |
| `default` | White round buttons and bar bullets |
| `dark` | Dark background, dark buttons, white active bullet |
| `minimal` | No button background, thin line bullets, square corners |
| `rounded` | Large corners, dot bullets with a long active dot |
| `glass` | Frosted translucent buttons and dot bullets |

```vue
<SlideContent variant="glass" :nav="true">...</SlideContent>
```

CSS variables, set on the slider or any parent (they also customize a variant):

| Variable | Default |
| --- | --- |
| `--slidecontent-height` | `300px` |
| `--slidecontent-max-width` | `1000px` |
| `--slidecontent-radius` | `10px` |
| `--slidecontent-background` | `#fff` |
| `--slidecontent-transition` | `0.3s` |
| `--slidecontent-button-color` | `#444` |
| `--slidecontent-button-background` | `#fff` |
| `--slidecontent-button-border` | `#444` |
| `--slidecontent-bullet-color` | `#fff` |
| `--slidecontent-bullet-active-color` | `rgba(68, 68, 68, 0.5)` |
| `--slidecontent-bullet-width` | `30px` |
| `--slidecontent-bullet-height` | `10px` |
| `--slidecontent-title-color` | inherited |
| `--slidecontent-title-background` | `rgba(255, 255, 255, 0.2)` |
| `--slidecontent-fullscreen-background` | `#000` |
| `--slidecontent-fullscreen-fit` | `contain` (`object-fit` of the images in fullscreen) |

Prop animation
```vue
<SlideContent :nav="true" :animation="{ direction: 'prev', time: 10000 }">
  ...
</SlideContent>
```

Without automatic animation
```vue
<SlideContent :nav="true" :animation="{ disabled: true }">
  ...
</SlideContent>
```

Props border and squared
```vue
<SlideContent :nav="true" border squared>
  ...
</SlideContent>
```

Without loop, with bullets only and a custom height
```vue
<SlideContent :loop="false" bullets :height="400" :animation="{ disabled: true }">
  ...
</SlideContent>
```

Fullscreen
```vue
<SlideContent :nav="true" fullscreen @fullscreen-change="(on) => console.log(on)">
  ...
</SlideContent>
```
In fullscreen the slider takes the whole screen and shows the photos whole on a dark background; Esc leaves and the arrow keys change slides.

Customize a variant
```vue
<SlideContent class="my-glass" variant="glass" :nav="true">...</SlideContent>

<style>
.my-glass {
  --slidecontent-bullet-active-color: #41b883;
}
</style>
```

Slide with link
```vue
<SlideItem
  title="slidecontent-vue on GitHub"
  img="/new-york.jpg"
  url="https://github.com/criar-art/slidecontent-vue"
  target="_blank"
/>
```

### How it works
Each `SlideItem` registers itself in the parent `SlideContent`, in page order. The first item with `actived` starts visible, otherwise the first item.
A manual change (button, bullet, swipe or arrow key) restarts the animation countdown, and a swipe never opens the link of the slide.

Accessibility: the animation pauses while the mouse is over the slider or the keyboard focus is inside it, and does not run when the system asks for reduced motion (`prefers-reduced-motion`). Changes made by the user are announced by screen readers, the automatic ones are not.

## Development

```sh
npm install
npm run dev          # demo app
npm run test:unit    # Vitest
npm run lint
npm run build        # demo app (Firebase Hosting)
npm run build:module # package in dist/
npm run publish      # publish dist/ to npm
```

### :performing_arts: Who can you talk to about the project?

* :ghost: @lucasferreiralimax
* :email: lucasferreiralimax@gmail.com
