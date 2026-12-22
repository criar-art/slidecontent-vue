import { version as vueVersion } from 'vue'
import pkg from '../package.json'

export const configApp = {
  name: 'slidecontent-vue',
  packageManagers: ['pnpm', 'yarn', 'bun'],
  npm: 'https://www.npmjs.com/package/slidecontent-vue',
  github: 'https://github.com/criar-art/slidecontent-vue',
  linkedin: 'https://www.linkedin.com/in/lucasferreiralimax',
  appVersion: pkg.version,
  vueVersion,
  stepsInstall: [
    {
      name: 'Install',
      language: 'bash',
      content: 'npm install slidecontent-vue',
    },
    {
      name: 'Usage',
      language: 'html',
      content: `<script setup>
import { SlideContent, SlideItem } from 'slidecontent-vue'
</script>

<template>
  <SlideContent name="My slides" :nav="true">
    <SlideItem title="First" img="/first.jpg" actived />
    <SlideItem title="Second" img="/second.jpg" />
  </SlideContent>
</template>`,
    },
  ],
}
