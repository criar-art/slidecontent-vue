import { describe, it, expect, vi, afterEach } from 'vitest'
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
})
