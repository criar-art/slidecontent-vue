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
| `nav` | `boolean` | `false` | Show the previous/next buttons and the bullets |
| `animation` | `{ time?, direction?, disabled? }` | `{ time: 6000, direction: 'next' }` | Automatic animation: interval in ms, `'next'` or `'prev'`, or `disabled: true` |
| `border` | `boolean` | `false` | Border and shadow around the slider |
| `squared` | `boolean` | `false` | Square corners |
| `type` | `string` | | Extra class for the root element |
| `labelPrev` | `string` | `'Previous slide'` | `aria-label` of the previous button |
| `labelNext` | `string` | `'Next slide'` | `aria-label` of the next button |
| `labelBullet` | `string` | `'Go to slide'` | `aria-label` prefix of the bullets (`Go to slide 1`) |

Event `change`: index of the visible slide.

## `SlideItem` props

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `string` | Title over the image, also its alt text |
| `img` | `string` | Image URL |
| `url` | `string` | Makes the slide a link |
| `target` | `string` | Link target (`_blank` adds `rel="noopener noreferrer"`) |
| `actived` | `boolean` | Starts as the visible slide (the `actived` class also works) |
| `titleHidden` | `boolean` | Hide the title, keeping it as alt text |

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
A manual change (button, bullet or swipe) restarts the animation countdown, and a swipe never opens the link of the slide.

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
