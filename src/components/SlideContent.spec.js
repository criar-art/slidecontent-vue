import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest'
import { h, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import SlideContent from './SlideContent.vue'
import SlideItem from './SlideItem.vue'

const mountSlides = (props = {}, items = [{ title: 'A' }, { title: 'B' }, { title: 'C' }]) =>
  mount(SlideContent, {
    attachTo: document.body,
    props,
    slots: { default: () => items.map((item) => h(SlideItem, { img: '/x.jpg', ...item })) },
  })

const activeTitle = (wrapper) => wrapper.find('.slide-item.actived h1').text()

afterEach(() => {
  vi.useRealTimers()
  document.body.innerHTML = ''
})

describe('SlideContent', () => {
  it('starts on the first slide', async () => {
    const wrapper = mountSlides()
    await nextTick()
    expect(wrapper.findAll('.slide-item.actived')).toHaveLength(1)
    expect(activeTitle(wrapper)).toBe('A')
  })

  it('starts on the slide marked actived (prop or class)', async () => {
    const byProp = mountSlides({}, [{ title: 'A' }, { title: 'B', actived: true }])
    const byClass = mountSlides({}, [{ title: 'A' }, { title: 'B', class: 'actived extra' }])
    await nextTick()
    expect(activeTitle(byProp)).toBe('B')
    expect(activeTitle(byClass)).toBe('B')
    expect(byClass.findAll('.slide-item.actived')).toHaveLength(1)
    expect(byClass.find('.slide-item.extra').exists()).toBe(true)
  })

  it('navigates with the buttons and wraps around', async () => {
    const wrapper = mountSlides({ nav: true })
    await nextTick()
    await wrapper.find('.btn.prev').trigger('click')
    expect(activeTitle(wrapper)).toBe('C')
    await wrapper.find('.btn.next').trigger('click')
    expect(activeTitle(wrapper)).toBe('A')
    expect(wrapper.emitted('change')).toEqual([[2], [0]])
  })

  it('renders a bullet per slide and goes to it', async () => {
    const wrapper = mountSlides({ nav: true })
    await nextTick()
    const bullets = wrapper.findAll('.bullet')
    expect(bullets).toHaveLength(3)
    await bullets[2].trigger('click')
    expect(activeTitle(wrapper)).toBe('C')
    expect(wrapper.findAll('.bullet')[2].attributes('aria-current')).toBe('true')
  })

  it('hides navigation without nav and applies border and squared', () => {
    const wrapper = mountSlides({ border: true, squared: true, type: 'infinite' })
    expect(wrapper.find('.btn').exists()).toBe(false)
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['border', 'squared', 'infinite']))
  })

  it('uses the custom labels', () => {
    const wrapper = mountSlides({ nav: true, labelPrev: 'Anterior', labelNext: 'Próximo', labelBullet: 'Slide' })
    expect(wrapper.find('.btn.prev').attributes('aria-label')).toBe('Anterior')
    expect(wrapper.find('.btn.next').attributes('aria-label')).toBe('Próximo')
  })

  it('animates every 6 seconds by default and follows the direction', async () => {
    vi.useFakeTimers()
    const wrapper = mountSlides()
    const reverse = mountSlides({ animation: { direction: 'prev', time: 1000 } })
    await nextTick()
    vi.advanceTimersByTime(1000)
    await nextTick()
    expect(activeTitle(reverse)).toBe('C')
    expect(activeTitle(wrapper)).toBe('A')
    vi.advanceTimersByTime(5000)
    await nextTick()
    expect(activeTitle(wrapper)).toBe('B')
  })

  it('does not animate when disabled', async () => {
    vi.useFakeTimers()
    const wrapper = mountSlides({ animation: { disabled: true } })
    await nextTick()
    vi.advanceTimersByTime(20000)
    await nextTick()
    expect(activeTitle(wrapper)).toBe('A')
  })

  it('changes slide with a swipe', async () => {
    const wrapper = mountSlides()
    await nextTick()
    await wrapper.trigger('pointerdown', { button: 0, clientX: 300 })
    await wrapper.trigger('pointermove', { clientX: 200 })
    await wrapper.trigger('pointermove', { clientX: 100 })
    await wrapper.trigger('pointermove', { clientX: 0 })
    await wrapper.trigger('pointerup')
    // a long swipe moves a single slide
    expect(activeTitle(wrapper)).toBe('B')
    await wrapper.trigger('pointerdown', { button: 0, clientX: 100 })
    await wrapper.trigger('pointermove', { clientX: 200 })
    expect(activeTitle(wrapper)).toBe('A')
  })

  it('stops at the ends without loop', async () => {
    const wrapper = mountSlides({ nav: true, loop: false })
    await nextTick()
    expect(wrapper.find('.btn.prev').attributes('disabled')).toBeDefined()
    await wrapper.find('.btn.next').trigger('click')
    await wrapper.find('.btn.next').trigger('click')
    expect(activeTitle(wrapper)).toBe('C')
    expect(wrapper.find('.btn.next').attributes('disabled')).toBeDefined()
  })

  it('stops the animation at the end without loop', async () => {
    vi.useFakeTimers()
    const wrapper = mountSlides({ loop: false, animation: { time: 1000 } })
    await nextTick()
    vi.advanceTimersByTime(10000)
    await nextTick()
    expect(activeTitle(wrapper)).toBe('C')
  })

  it('shows the bullets apart from the arrows', async () => {
    const onlyBullets = mountSlides({ bullets: true })
    const onlyArrows = mountSlides({ nav: true, bullets: false })
    await nextTick()
    expect(onlyBullets.find('.btn').exists()).toBe(false)
    expect(onlyBullets.findAll('.bullet')).toHaveLength(3)
    expect(onlyArrows.find('.btn').exists()).toBe(true)
    expect(onlyArrows.find('.bullet').exists()).toBe(false)
  })

  it('does not emit change for the current slide', async () => {
    const wrapper = mountSlides({ nav: true })
    await nextTick()
    await wrapper.findAll('.bullet')[0].trigger('click')
    expect(wrapper.emitted('change')).toBeUndefined()
  })

  it('sets the height', () => {
    expect(mountSlides({ height: 400 }).attributes('style')).toContain('--slidecontent-height: 400px')
    expect(mountSlides({ height: '50vh' }).attributes('style')).toContain('--slidecontent-height: 50vh')
  })

  it('changes slide with the arrow keys, unless keyboard is off', async () => {
    const wrapper = mountSlides()
    const off = mountSlides({ keyboard: false })
    await nextTick()
    await wrapper.trigger('keydown', { key: 'ArrowRight' })
    await off.trigger('keydown', { key: 'ArrowRight' })
    expect(activeTitle(wrapper)).toBe('B')
    expect(activeTitle(off)).toBe('A')
  })

  it('ignores swipes when swipe is off', async () => {
    const wrapper = mountSlides({ swipe: false })
    await nextTick()
    await wrapper.trigger('pointerdown', { button: 0, clientX: 300 })
    await wrapper.trigger('pointermove', { clientX: 100 })
    expect(activeTitle(wrapper)).toBe('A')
  })

  it('pauses the animation while hovered or focused', async () => {
    vi.useFakeTimers()
    const wrapper = mountSlides({ nav: true, animation: { time: 1000 } })
    await nextTick()
    await wrapper.trigger('pointerenter', { pointerType: 'mouse' })
    vi.advanceTimersByTime(3000)
    await nextTick()
    expect(activeTitle(wrapper)).toBe('A')
    expect(wrapper.find('.slide-slots').attributes('aria-live')).toBe('polite')
    await wrapper.trigger('pointerleave')
    vi.advanceTimersByTime(1000)
    await nextTick()
    expect(activeTitle(wrapper)).toBe('B')
    expect(wrapper.find('.slide-slots').attributes('aria-live')).toBe('off')
    // keyboard focus (focus-visible) pauses
    wrapper.find('.btn.next').element.focus()
    vi.advanceTimersByTime(3000)
    await nextTick()
    expect(activeTitle(wrapper)).toBe('B')
  })

  it('keeps animating after a mouse click on a button', async () => {
    vi.useFakeTimers()
    const wrapper = mountSlides({ nav: true, animation: { time: 1000 } })
    await nextTick()
    // a mouse click focuses the button without :focus-visible
    const button = wrapper.find('.btn.next').element
    button.matches = () => false
    await wrapper.find('.btn.next').trigger('focusin')
    vi.advanceTimersByTime(1000)
    await nextTick()
    expect(activeTitle(wrapper)).toBe('B')
  })

  it('does not animate when the user prefers reduced motion', async () => {
    vi.useFakeTimers()
    window.matchMedia = vi.fn(() => ({ matches: true }))
    try {
      const wrapper = mountSlides({ animation: { time: 1000 } })
      await nextTick()
      vi.advanceTimersByTime(3000)
      await nextTick()
      expect(activeTitle(wrapper)).toBe('A')
    } finally {
      delete window.matchMedia
    }
  })

  it('applies the variant class', () => {
    expect(mountSlides({ variant: 'glass' }).classes()).toContain('variant-glass')
    expect(mountSlides().classes()).toContain('variant-default')
  })

  describe('fullscreen', () => {
    let fullscreenElement = null
    const fire = () => document.dispatchEvent(new Event('fullscreenchange'))

    beforeEach(() => {
      fullscreenElement = null
      Object.defineProperty(document, 'fullscreenEnabled', { configurable: true, value: true })
      Object.defineProperty(document, 'fullscreenElement', { configurable: true, get: () => fullscreenElement })
      HTMLElement.prototype.requestFullscreen = function () {
        fullscreenElement = this
        fire()
        return Promise.resolve()
      }
      document.exitFullscreen = () => {
        fullscreenElement = null
        fire()
        return Promise.resolve()
      }
    })

    afterEach(() => {
      delete document.fullscreenEnabled
      delete document.fullscreenElement
      delete HTMLElement.prototype.requestFullscreen
      delete document.exitFullscreen
    })

    it('shows the button only with the fullscreen prop', async () => {
      const without = mountSlides()
      const withButton = mountSlides({ fullscreen: true })
      await nextTick()
      expect(without.find('.fullscreen-btn').exists()).toBe(false)
      expect(withButton.find('.fullscreen-btn').exists()).toBe(true)
    })

    it('enters and leaves fullscreen and emits fullscreenChange', async () => {
      const wrapper = mountSlides({ fullscreen: true, labelFullscreen: 'Tela cheia' })
      await nextTick()
      const button = wrapper.find('.fullscreen-btn')
      expect(button.attributes('aria-label')).toBe('Tela cheia')
      await button.trigger('click')
      await nextTick()
      expect(wrapper.classes()).toContain('is-fullscreen')
      expect(button.attributes('aria-label')).toBe('Exit fullscreen')
      await button.trigger('click')
      await nextTick()
      expect(wrapper.classes()).not.toContain('is-fullscreen')
      expect(wrapper.emitted('fullscreenChange')).toEqual([[true], [false]])
    })

    it('hides the button when the browser has no fullscreen', async () => {
      Object.defineProperty(document, 'fullscreenEnabled', { configurable: true, value: false })
      const wrapper = mountSlides({ fullscreen: true })
      await nextTick()
      expect(wrapper.find('.fullscreen-btn').exists()).toBe(false)
    })
  })
})
