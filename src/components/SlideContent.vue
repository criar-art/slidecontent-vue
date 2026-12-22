<script setup>
import { computed, onBeforeUnmount, onMounted, provide, ref, shallowRef, watch } from 'vue'
import { slideContentKey } from './context'
import {
  exitFullscreen,
  FULLSCREEN_EVENTS,
  fullscreenElement,
  fullscreenSupported,
  isKeyboardFocus,
  requestFullscreen,
} from './fullscreen'

defineOptions({ name: 'SlideContent' })

const props = defineProps({
  /** Accessible name of the slider (aria-label). */
  name: String,
  /** Extra class for the root, kept for compatibility (e.g. "infinite"). */
  type: String,
  /** Show the previous/next buttons (and the bullets, unless `bullets` says otherwise). */
  nav: Boolean,
  /** Show the bullets; follows `nav` when not set. */
  bullets: { type: Boolean, default: undefined },
  /** { time?: number, direction?: 'next' | 'prev', disabled?: boolean } */
  animation: Object,
  /** Go from the last slide back to the first (and the other way round). */
  loop: { type: Boolean, default: true },
  /** Pause the animation while the mouse is over the slider. */
  pauseOnHover: { type: Boolean, default: true },
  /** Change slides by dragging with mouse, pen or touch. */
  swipe: { type: Boolean, default: true },
  /** Change slides with the arrow keys when the focus is in the slider. */
  keyboard: { type: Boolean, default: true },
  /** Ready-made style: "dark", "minimal", "rounded" or "glass". */
  variant: { type: String, default: 'default' },
  /** Height of the slider: number in px or any CSS length (default 300px). */
  height: [Number, String],
  border: Boolean,
  squared: Boolean,
  labelPrev: { type: String, default: 'Previous slide' },
  labelNext: { type: String, default: 'Next slide' },
  labelBullet: { type: String, default: 'Go to slide' },
  /** Show a button that puts the slider in fullscreen (when the browser supports it). */
  fullscreen: Boolean,
  labelFullscreen: { type: String, default: 'Enter fullscreen' },
  labelExitFullscreen: { type: String, default: 'Exit fullscreen' },
})

const emit = defineEmits(['change', 'fullscreenChange'])

const DEFAULT_TIME = 6000
const SWIPE_DISTANCE = 50

// Slides register themselves (see SlideItem) and are kept in document order
const items = shallowRef([])
const active = shallowRef(null)
let hasInitial = false

const activeIndex = computed(() => items.value.indexOf(active.value))
const total = computed(() => items.value.length)
const canPrev = computed(() => total.value > 1 && (props.loop || activeIndex.value > 0))
const canNext = computed(() => total.value > 1 && (props.loop || activeIndex.value < total.value - 1))
const showBullets = computed(() => props.bullets ?? props.nav)
const style = computed(() => {
  if (props.height === undefined || props.height === '') return undefined
  const height = typeof props.height === 'number' ? `${props.height}px` : props.height
  return { '--slidecontent-height': height }
})

function register(item) {
  items.value = [...items.value, item].sort((a, b) =>
    a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
  )
  if (item.actived && !hasInitial) {
    hasInitial = true
    active.value = item
  } else if (!active.value) {
    active.value = items.value[0]
  }
}

function unregister(item) {
  items.value = items.value.filter((i) => i !== item)
  if (active.value === item) active.value = items.value[0] ?? null
}

provide(slideContentKey, {
  register,
  unregister,
  isActive: (item) => active.value === item,
})

/** Shows the slide at `index`; returns false when there is nowhere to go. */
function go(index) {
  const count = total.value
  if (!count) return false
  const next = props.loop ? ((index % count) + count) % count : Math.min(Math.max(index, 0), count - 1)
  if (next === activeIndex.value) return false
  active.value = items.value[next]
  emit('change', next)
  return true
}

const prev = () => go(activeIndex.value - 1)
const next = () => go(activeIndex.value + 1)

// Automatic animation: paused while hovered or focused, and off when the
// user asks the system for reduced motion
let timer = null
const autoplaying = ref(false)
let hovered = false
let focused = false
const time = computed(() => (props.animation?.disabled ? 0 : props.animation?.time ?? DEFAULT_TIME))

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

function stopTimer() {
  clearInterval(timer)
  timer = null
  autoplaying.value = false
}

function startTimer() {
  stopTimer()
  if (time.value > 0 && !hovered && !focused && !reducedMotion()) {
    timer = setInterval(() => {
      const moved = props.animation?.direction === 'prev' ? prev() : next()
      // Without loop the animation stops at the end
      if (!moved) stopTimer()
    }, time.value)
    autoplaying.value = true
  }
}

// A manual change restarts the countdown, so the slide does not jump right away
function userGo(action) {
  action()
  if (timer) startTimer()
}

onMounted(startTimer)
onBeforeUnmount(stopTimer)
watch(() => [time.value, props.animation?.direction, props.loop], startTimer)

// Swipe with mouse, pen or touch (vertical scrolling stays with the browser)
let startX = null
let dragged = false

function onPointerDown(event) {
  if (!props.swipe || event.button !== 0) return
  startX = event.clientX
  dragged = false
}

function onPointerMove(event) {
  if (startX === null) return
  const delta = event.clientX - startX
  if (Math.abs(delta) >= SWIPE_DISTANCE) {
    userGo(delta < 0 ? next : prev)
    // One slide per gesture: wait for the next pointerdown
    startX = null
    dragged = true
  }
}

function onPointerUp() {
  startX = null
}

function onPointerEnter(event) {
  if (!props.pauseOnHover || event.pointerType !== 'mouse') return
  hovered = true
  stopTimer()
}

function onPointerLeave() {
  startX = null
  if (!hovered) return
  hovered = false
  startTimer()
}

function onFocusIn(event) {
  if (!isKeyboardFocus(event.target)) return
  focused = true
  stopTimer()
}

function onFocusOut(event) {
  if (event.currentTarget.contains(event.relatedTarget)) return
  focused = false
  startTimer()
}

function onKeydown(event) {
  if (!props.keyboard) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    userGo(event.key === 'ArrowLeft' ? prev : next)
  }
}

// A swipe must not also open the link of the slide under the pointer
function onClickCapture(event) {
  if (dragged) {
    event.preventDefault()
    event.stopPropagation()
    dragged = false
  }
}

// Fullscreen
const root = ref(null)
const isFullscreen = ref(false)
const canFullscreen = ref(false)

function onFullscreenChange() {
  const now = fullscreenElement() === root.value
  if (now === isFullscreen.value) return
  isFullscreen.value = now
  emit('fullscreenChange', now)
}

function toggleFullscreen() {
  return isFullscreen.value ? exitFullscreen() : requestFullscreen(root.value)
}

onMounted(() => {
  canFullscreen.value = fullscreenSupported()
  FULLSCREEN_EVENTS.forEach((name) => document.addEventListener(name, onFullscreenChange))
})

onBeforeUnmount(() => {
  FULLSCREEN_EVENTS.forEach((name) => document.removeEventListener(name, onFullscreenChange))
})

defineExpose({ prev, next, go, activeIndex, toggleFullscreen, isFullscreen })
</script>

<template>
  <section
    ref="root"
    class="slide-content"
    :class="[type, `variant-${variant || 'default'}`, { border, squared, swipe, 'is-fullscreen': isFullscreen }]"
    :style="style"
    :aria-label="name"
    aria-roledescription="carousel"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @keydown="onKeydown"
    @click.capture="onClickCapture"
    @dragstart.prevent
  >
    <div class="slide-slots" :aria-live="autoplaying ? 'off' : 'polite'">
      <slot />
    </div>
    <div v-if="nav" class="slide-navigation">
      <button class="btn prev" type="button" :aria-label="labelPrev" :disabled="!canPrev" @click="userGo(prev)">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path fill="currentColor" d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
        </svg>
      </button>
      <button class="btn next" type="button" :aria-label="labelNext" :disabled="!canNext" @click="userGo(next)">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path fill="currentColor" d="M8.59 16.59 10 18l6-6-6-6-1.41 1.41L13.17 12z" />
        </svg>
      </button>
    </div>
    <button
      v-if="fullscreen && canFullscreen"
      class="fullscreen-btn"
      type="button"
      :aria-label="isFullscreen ? labelExitFullscreen : labelFullscreen"
      @click="toggleFullscreen"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          v-if="isFullscreen"
          fill="currentColor"
          d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"
        />
        <path
          v-else
          fill="currentColor"
          d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"
        />
      </svg>
    </button>
    <div v-if="showBullets" class="slide-bullets">
      <button
        v-for="(item, index) in items"
        :key="index"
        class="bullet"
        type="button"
        :class="{ active: index === activeIndex }"
        :aria-label="`${labelBullet} ${index + 1}`"
        :aria-current="index === activeIndex ? 'true' : undefined"
        @click="userGo(() => go(index))"
      />
    </div>
  </section>
</template>

<style scoped>
/*
 * Public variables (--slidecontent-*) always win; the variants only set the
 * private fallbacks (--sc-*), so a variant can still be customized.
 */
.slide-content {
  background: var(--slidecontent-background, var(--sc-background, #fff));
  border-radius: var(--slidecontent-radius, var(--sc-radius, 10px));
  box-sizing: border-box;
  color: #000;
  height: var(--slidecontent-height, 300px);
  margin: 0 auto;
  max-height: 100vh;
  max-width: var(--slidecontent-max-width, 1000px);
  overflow: hidden;
  position: relative;
  width: calc(100% - 20px);
}

.slide-content.swipe {
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
}

.slide-content.swipe:active {
  cursor: grabbing;
}

.slide-content.border {
  box-shadow: 0 0 0 2px #fff, 0 0 0 3px #222, 0 5px 20px rgba(0, 0, 0, 0.5);
}

.slide-content.squared,
.slide-content.squared .btn,
.slide-content.squared .bullet,
.slide-content.squared .fullscreen-btn {
  border-radius: 0;
}

/* Fullscreen: the whole screen, photos shown whole on a dark background */
.slide-content.is-fullscreen {
  --sc-fit: var(--slidecontent-fullscreen-fit, contain);
  background: var(--slidecontent-fullscreen-background, #000);
  border-radius: 0;
  height: 100vh;
  max-height: none;
  max-width: none;
  width: 100%;
}

.btn {
  align-items: center;
  backdrop-filter: var(--sc-button-filter, none);
  background: var(--slidecontent-button-background, var(--sc-button-background, #fff));
  border: 1px solid var(--slidecontent-button-border, var(--sc-button-border, #444));
  border-radius: 100%;
  box-shadow: var(--sc-button-shadow, 0 0 0 2px rgba(255, 255, 255, 0.5), 0 0 10px 10px rgba(0, 0, 0, 0.1));
  color: var(--slidecontent-button-color, var(--sc-button-color, #444));
  cursor: pointer;
  display: flex;
  height: 40px;
  justify-content: center;
  padding: 0;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  transition: 0.3s all;
  width: 40px;
  z-index: 2;
}

.btn:hover:not(:disabled),
.btn:focus-visible {
  background: var(--sc-button-hover-background, var(--slidecontent-button-color, var(--sc-button-color, #444)));
  border-color: var(--slidecontent-button-background, var(--sc-button-background, #fff));
  box-shadow: var(--sc-button-shadow-hover, 0 0 10px 10px rgba(255, 255, 255, 0.5));
  color: var(--sc-button-hover-color, var(--slidecontent-button-background, var(--sc-button-background, #fff)));
  transform: translateY(-50%) scale(1.2);
}

.btn:disabled {
  cursor: default;
  opacity: 0.4;
}

.prev {
  left: 10px;
}

.prev:active:not(:disabled) {
  transform: translateX(-5px) translateY(-50%) scale(1.2);
}

.next {
  right: 10px;
}

.next:active:not(:disabled) {
  transform: translateX(5px) translateY(-50%) scale(1.2);
}

.slide-bullets {
  align-items: center;
  bottom: 20px;
  display: flex;
  justify-content: center;
  left: 50%;
  position: absolute;
  transform: translateX(-50%);
  z-index: 2;
}

.bullet {
  background-color: var(--slidecontent-bullet-color, var(--sc-bullet-color, #fff));
  border: 2px solid var(--slidecontent-bullet-color, var(--sc-bullet-color, #fff));
  border-radius: 10px;
  box-sizing: content-box;
  cursor: pointer;
  height: var(--slidecontent-bullet-height, var(--sc-bullet-height, 10px));
  margin: 0 5px;
  padding: 0;
  transition: 0.3s all;
  width: var(--slidecontent-bullet-width, var(--sc-bullet-width, 30px));
}

.bullet.active {
  background-color: var(--slidecontent-bullet-active-color, var(--sc-bullet-active-color, rgba(68, 68, 68, 0.5)));
  cursor: default;
}

.fullscreen-btn {
  align-items: center;
  backdrop-filter: var(--sc-button-filter, none);
  background: var(--slidecontent-button-background, var(--sc-button-background, #fff));
  border: 1px solid var(--slidecontent-button-border, var(--sc-button-border, #444));
  border-radius: 8px;
  box-shadow: var(--sc-button-shadow, 0 0 0 2px rgba(255, 255, 255, 0.5), 0 0 10px 10px rgba(0, 0, 0, 0.1));
  color: var(--slidecontent-button-color, var(--sc-button-color, #444));
  cursor: pointer;
  display: flex;
  height: 36px;
  justify-content: center;
  padding: 0;
  position: absolute;
  right: 10px;
  top: 10px;
  transition: 0.3s all;
  width: 36px;
  z-index: 3;
}

.fullscreen-btn:hover,
.fullscreen-btn:focus-visible {
  background: var(--sc-button-hover-background, var(--slidecontent-button-color, var(--sc-button-color, #444)));
  color: var(--sc-button-hover-color, var(--slidecontent-button-background, var(--sc-button-background, #fff)));
}

/* Ready-made variants */

.slide-content.variant-dark {
  --sc-background: #111;
  --sc-button-background: #222;
  --sc-button-border: #555;
  --sc-button-color: #fff;
  --sc-button-shadow: 0 0 10px 4px rgba(0, 0, 0, 0.4);
  --sc-button-shadow-hover: 0 0 10px 6px rgba(0, 0, 0, 0.5);
  --sc-bullet-color: #555;
  --sc-bullet-active-color: #fff;
  --sc-title-background: rgba(0, 0, 0, 0.45);
  --sc-title-box-shadow: none;
  --sc-title-color: #fff;
  --sc-title-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
  color: #fff;
}

.slide-content.variant-minimal {
  --sc-radius: 0;
  --sc-button-background: transparent;
  --sc-button-border: transparent;
  --sc-button-color: #fff;
  --sc-button-shadow: none;
  --sc-button-shadow-hover: none;
  --sc-button-hover-background: rgba(0, 0, 0, 0.35);
  --sc-button-hover-color: #fff;
  --sc-bullet-color: rgba(255, 255, 255, 0.5);
  --sc-bullet-active-color: #fff;
  --sc-bullet-height: 3px;
  --sc-bullet-width: 24px;
}

.slide-content.variant-minimal .btn,
.slide-content.variant-minimal .fullscreen-btn {
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6));
}

.slide-content.variant-minimal .bullet {
  border-width: 0;
}

.slide-content.variant-rounded {
  --sc-radius: 24px;
  --sc-bullet-height: 10px;
  --sc-bullet-width: 10px;
}

.slide-content.variant-rounded .bullet.active {
  width: calc(var(--slidecontent-bullet-width, var(--sc-bullet-width)) * 3);
}

.slide-content.variant-glass {
  --sc-radius: 16px;
  --sc-button-background: rgba(255, 255, 255, 0.25);
  --sc-button-border: rgba(255, 255, 255, 0.5);
  --sc-button-color: #fff;
  --sc-button-filter: blur(8px);
  --sc-button-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  --sc-button-shadow-hover: 0 4px 20px rgba(0, 0, 0, 0.3);
  --sc-button-hover-background: rgba(255, 255, 255, 0.9);
  --sc-button-hover-color: #222;
  --sc-bullet-color: rgba(255, 255, 255, 0.4);
  --sc-bullet-active-color: #fff;
  --sc-bullet-height: 8px;
  --sc-bullet-width: 8px;
  --sc-title-background: rgba(255, 255, 255, 0.3);
  --sc-title-box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.slide-content.variant-glass .bullet {
  border-color: transparent;
}
</style>
