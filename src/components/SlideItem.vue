<script setup>
import { computed, inject, markRaw, normalizeClass, onBeforeUnmount, onMounted, ref, useAttrs } from 'vue'
import { slideContentKey } from './context'

defineOptions({ name: 'SlideItem', inheritAttrs: false })

const props = defineProps({
  title: String,
  img: String,
  url: String,
  target: String,
  /** Starts as the visible slide. */
  actived: Boolean,
  /** Use the title only as the image alt text. */
  titleHidden: Boolean,
})

const attrs = useAttrs()
const root = ref(null)
const context = inject(slideContentKey, null)
const self = markRaw({ el: null, actived: props.actived })

// The "actived" class (older usage) marks the starting slide, like the prop:
// it is removed from the rendered classes so it does not keep the slide visible.
const extraClass = computed(() =>
  normalizeClass(attrs.class)
    .split(' ')
    .filter((name) => name && name !== 'actived'),
)
const otherAttrs = computed(() => {
  // eslint-disable-next-line no-unused-vars
  const { class: _class, ...rest } = attrs
  return rest
})

// Only relative URLs and safe schemes become links (no javascript: or data:)
const SAFE_SCHEMES = ['http', 'https', 'mailto', 'tel']
const safeUrl = computed(() => {
  const url = props.url?.trim()
  if (!url) return null
  // Browsers drop control characters and spaces when reading the scheme
  // eslint-disable-next-line no-control-regex
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(url.replace(/[\u0000-\u001F\s]/g, ''))?.[1]
  return !scheme || SAFE_SCHEMES.includes(scheme.toLowerCase()) ? url : null
})

const isActive = computed(() => (context ? context.isActive(self) : props.actived))
const showTitle = computed(() => props.title && !props.titleHidden)

onMounted(() => {
  self.el = root.value
  self.actived = props.actived || normalizeClass(attrs.class).split(' ').includes('actived')
  context?.register(self)
})

onBeforeUnmount(() => context?.unregister(self))
</script>

<template>
  <article
    ref="root"
    v-bind="otherAttrs"
    class="slide-item"
    :class="[extraClass, { actived: isActive }]"
    role="group"
    aria-roledescription="slide"
    :aria-hidden="isActive ? 'false' : 'true'"
  >
    <a
      v-if="safeUrl"
      class="slide-link"
      :href="safeUrl"
      :target="target"
      :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
      :tabindex="isActive ? undefined : -1"
    >
      <h1 v-if="showTitle">{{ title }}</h1>
      <img :src="img" :alt="title || ''" draggable="false" />
    </a>
    <template v-else>
      <h1 v-if="showTitle">{{ title }}</h1>
      <img :src="img" :alt="title || ''" draggable="false" />
    </template>
  </article>
</template>

<style scoped>
.slide-item {
  align-items: center;
  display: flex;
  inset: 0;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  position: absolute;
  transition: opacity var(--slidecontent-transition, 0.3s);
}

.slide-item.actived {
  opacity: 1;
  pointer-events: auto;
  z-index: 1;
}

.slide-item.actived h1 {
  animation: 3s slide-item-title;
}

.slide-link {
  align-items: center;
  color: #000;
  display: flex;
  inset: 0;
  justify-content: center;
  position: absolute;
  text-decoration: none;
}

img {
  height: 100%;
  object-fit: var(--sc-fit, cover);
  pointer-events: none;
  width: 100%;
}

h1 {
  backdrop-filter: blur(5px);
  background: var(--slidecontent-title-background, var(--sc-title-background, rgba(255, 255, 255, 0.2)));
  box-shadow: var(--sc-title-box-shadow, 0 0 10px 5px rgba(255, 255, 255, 0.5));
  color: var(--slidecontent-title-color, var(--sc-title-color, inherit));
  box-sizing: border-box;
  font-size: 2em;
  font-weight: normal;
  left: 50%;
  margin: 0;
  padding: 0.5em;
  pointer-events: none;
  position: absolute;
  text-align: center;
  text-shadow: var(--sc-title-shadow, 1px 1px #fff, -1px -1px #fff, 1px -1px #fff, -1px 1px #fff, 0 0 5px #fff);
  top: 50%;
  transform: translateX(-50%) translateY(-50%);
  user-select: none;
  width: 100%;
  z-index: 1;
}

@keyframes slide-item-title {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
</style>
