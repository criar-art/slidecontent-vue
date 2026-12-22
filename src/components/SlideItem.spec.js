import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SlideItem from './SlideItem.vue'

describe('SlideItem', () => {
  it('renders title and image', () => {
    const wrapper = mount(SlideItem, { props: { title: 'City', img: '/city.jpg' } })
    expect(wrapper.find('h1').text()).toBe('City')
    expect(wrapper.find('img').attributes('src')).toBe('/city.jpg')
    expect(wrapper.find('img').attributes('alt')).toBe('City')
  })

  it('wraps the content in a link with url', () => {
    const wrapper = mount(SlideItem, {
      props: { title: 'City', img: '/city.jpg', url: 'https://example.com', target: '_blank' },
    })
    const link = wrapper.find('a')
    expect(link.attributes('href')).toBe('https://example.com')
    expect(link.attributes('rel')).toBe('noopener noreferrer')
  })

  it('does not link unsafe urls', () => {
    for (const url of ['javascript:alert(1)', ' JaVa\tscript:alert(1)', 'data:text/html,x']) {
      const wrapper = mount(SlideItem, { props: { title: 'City', img: '/city.jpg', url } })
      expect(wrapper.find('a').exists()).toBe(false)
      expect(wrapper.find('img').exists()).toBe(true)
    }
    const relative = mount(SlideItem, { props: { img: '/city.jpg', url: '/about' } })
    expect(relative.find('a').attributes('href')).toBe('/about')
  })

  it('hides the title with titleHidden but keeps the alt text', () => {
    const wrapper = mount(SlideItem, { props: { title: 'City', img: '/city.jpg', titleHidden: true } })
    expect(wrapper.find('h1').exists()).toBe(false)
    expect(wrapper.find('img').attributes('alt')).toBe('City')
  })

  it('is visible alone when actived', () => {
    const wrapper = mount(SlideItem, { props: { actived: true } })
    expect(wrapper.classes()).toContain('actived')
    expect(wrapper.attributes('aria-hidden')).toBe('false')
  })
})
