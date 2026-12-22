<script setup>
import { computed, onBeforeUnmount, onMounted, provide, shallowRef, watch } from 'vue'
import { slideContentKey } from './context'

defineOptions({ name: 'SlideContent' })

const props = defineProps({
  /** Accessible name of the slider (aria-label). */
  name: String,
  /** Extra class for the root, kept for compatibility (e.g. "infinite"). */
  type: String,
  /** Show the previous/next buttons and the bullets. */
  nav: Boolean,
  /** { time?: number, direction?: 'next' | 'prev', disabled?: boolean } */
  animation: Object,
  border: Boolean,
  squared: Boolean,
  labelPrev: { type: String, default: 'Previous slide' },
  labelNext: { type: String, default: 'Next slide' },
  labelBullet: { type: String, default: 'Go to slide' },
})

const emit = defineEmits(['change'])

const DEFAULT_TIME = 6000
const SWIPE_DISTANCE = 50

// Slides register themselves (see SlideItem) and are kept in document order
const items = shallowRef([])
const active = shallowRef(null)
let hasInitial = false

const activeIndex = computed(() => items.value.indexOf(active.value))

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

function go(index) {
  const total = items.value.length
  if (!total) return
  const next = ((index % total) + total) % total
  active.value = items.value[next]
  emit('change', next)
}

const prev = () => go(activeIndex.value - 1)
const next = () => go(activeIndex.value + 1)

// Automatic animation
let timer = null
const time = computed(() => (props.animation?.disabled ? 0 : props.animation?.time ?? DEFAULT_TIME))

function stopTimer() {
  clearInterval(timer)
  timer = null
}

function startTimer() {
  stopTimer()
  if (time.value > 0) {
    timer = setInterval(() => (props.animation?.direction === 'prev' ? prev() : next()), time.value)
  }
}

// A manual change restarts the countdown, so the slide does not jump right away
function userGo(action) {
  action()
  if (timer) startTimer()
}

onMounted(startTimer)
onBeforeUnmount(stopTimer)
watch(() => [time.value, props.animation?.direction], startTimer)

// Swipe with mouse, pen or touch (vertical scrolling stays with the browser)
let startX = null
let dragged = false

function onPointerDown(event) {
  if (event.button !== 0) return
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

// A swipe must not also open the link of the slide under the pointer
function onClickCapture(event) {
  if (dragged) {
    event.preventDefault()
    event.stopPropagation()
    dragged = false
  }
}

defineExpose({ prev, next, go, activeIndex })
</script>

<template>
  <section
    class="slide-content"
    :class="[type, { border, squared }]"
    :aria-label="name"
    aria-roledescription="carousel"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @pointerleave="onPointerUp"
    @click.capture="onClickCapture"
    @dragstart.prevent
  >
    <div class="slide-slots">
      <slot />
    </div>
    <template v-if="nav">
      <div class="slide-navigation">
        <button class="btn prev" type="button" :aria-label="labelPrev" @click="userGo(prev)">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path fill="currentColor" d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>
        <button class="btn next" type="button" :aria-label="labelNext" @click="userGo(next)">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path fill="currentColor" d="M8.59 16.59 10 18l6-6-6-6-1.41 1.41L13.17 12z" />
          </svg>
        </button>
      </div>
      <div class="slide-bullets">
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
    </template>
  </section>
</template>

<style scoped>
.slide-content {
  background: #fff;
  border-radius: 10px;
  box-sizing: border-box;
  color: #000;
  cursor: grab;
  margin: 0 auto;
  max-height: 100vh;
  max-width: 1000px;
  min-height: 300px;
  overflow: hidden;
  position: relative;
  touch-action: pan-y;
  user-select: none;
  width: calc(100% - 20px);
}

.slide-content:active {
  cursor: grabbing;
}

.slide-content.border {
  box-shadow: 0 0 0 2px #fff, 0 0 0 3px #222, 0 5px 20px rgba(0, 0, 0, 0.5);
}

.slide-content.squared,
.slide-content.squared .btn,
.slide-content.squared .bullet {
  border-radius: 0;
}

.btn {
  align-items: center;
  background: #fff;
  border: 1px solid #444;
  border-radius: 100%;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.5), 0 0 10px 10px rgba(0, 0, 0, 0.1);
  color: #444;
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

.btn:hover,
.btn:focus-visible {
  background: #444;
  border-color: #fff;
  box-shadow: 0 0 10px 10px rgba(255, 255, 255, 0.5);
  color: #fff;
  transform: translateY(-50%) scale(1.2);
}

.prev {
  left: 10px;
}

.prev:active {
  transform: translateX(-5px) translateY(-50%) scale(1.2);
}

.next {
  right: 10px;
}

.next:active {
  transform: translateX(5px) translateY(-50%) scale(1.2);
}

.slide-bullets {
  bottom: 20px;
  display: flex;
  justify-content: center;
  left: 50%;
  position: absolute;
  transform: translateX(-50%);
  z-index: 2;
}

.bullet {
  background-color: #fff;
  border: 2px solid #fff;
  border-radius: 10px;
  cursor: pointer;
  height: 10px;
  margin: 0 5px;
  padding: 0;
  width: 30px;
}

.bullet.active {
  background-color: rgba(68, 68, 68, 0.5);
  cursor: default;
}
</style>
