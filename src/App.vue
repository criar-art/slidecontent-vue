<script setup>
import { ref } from 'vue'
import Nucleus, { NucleusBox, NucleusCode } from 'nucleus-vue'
import { SlideContent, SlideItem } from './main-slidecontent'
import { configApp } from './App.config'

const images = {
  ermelino: '/assets/ermelino.jpg',
  favela: '/assets/faveladascriancas.jpg',
  motorcycle: '/assets/motorcycle.jpg',
  newYork: '/assets/new-york.jpg',
}

const variants = [
  { name: 'dark', description: 'Dark background, dark buttons and a white active bullet.' },
  { name: 'minimal', description: 'Buttons without background, thin line bullets and square corners.' },
  { name: 'rounded', description: 'Large corners and dot bullets with a long active dot.' },
  { name: 'glass', description: 'Frosted translucent buttons and dot bullets.' },
]

const changeIndex = ref(0)
const fullscreenOn = ref(false)
</script>

<template>
  <Nucleus :config="configApp">
    <NucleusBox class="example" title="Navigation without automatic animation">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 1" :nav="true" :animation="{ disabled: true }">
  <SlideItem title="Ermelino Matarazzo" img="/assets/ermelino.jpg" />
  <SlideItem title="Faith in God" img="/assets/faveladascriancas.jpg" actived />
  <SlideItem img="/assets/motorcycle.jpg" />
  <SlideItem img="/assets/new-york.jpg" />
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 1" :nav="true" :animation="{ disabled: true }">
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" actived />
        <SlideItem :img="images.motorcycle" />
        <SlideItem :img="images.newYork" />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Without navigation (automatic animation only)">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 2">
  <SlideItem title="Ermelino Matarazzo" img="/assets/ermelino.jpg" />
  <SlideItem title="Faith in God" img="/assets/faveladascriancas.jpg" />
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 2">
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Prop animation: time and direction">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 3" :nav="true" :animation="{ direction: 'prev', time: 3000 }">
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 3" :nav="true" :animation="{ direction: 'prev', time: 3000 }">
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" />
        <SlideItem :img="images.newYork" />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Prop fullscreen">
      <NucleusCode language="html">
        {{`<SlideContent
  name="Example 4"
  :nav="true"
  fullscreen
  @fullscreen-change="(on) => fullscreenOn = on"
>
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 4" :nav="true" fullscreen @fullscreen-change="(on) => (fullscreenOn = on)">
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" />
        <SlideItem title="Modern Office" :img="images.newYork" titleHidden />
        <SlideItem title="Moto Life" :img="images.motorcycle" titleHidden />
      </SlideContent>
      <p>Fullscreen: <code>{{ fullscreenOn }}</code>. Press Esc to leave; the arrow keys change slides.</p>
    </NucleusBox>

    <NucleusBox class="example" title="Prop border">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 5" :nav="true" border>
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 5" :nav="true" border>
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" actived />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Prop squared">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 6" :nav="true" border squared>
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 6" :nav="true" border squared>
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" actived />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Props loop, bullets and height">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 7" :loop="false" bullets :height="400" :animation="{ disabled: true }">
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 7" :loop="false" bullets :height="400" :animation="{ disabled: true }">
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" />
        <SlideItem :img="images.motorcycle" />
      </SlideContent>
      <p>Without <code>loop</code> the slider stops at the ends; <code>bullets</code> shows the bullets without the arrows.</p>
    </NucleusBox>

    <NucleusBox class="example" title="Props pauseOnHover, swipe and keyboard">
      <NucleusCode language="html">
        {{`<SlideContent
  name="Example 8"
  :nav="true"
  :pauseOnHover="false"
  :swipe="false"
  :keyboard="false"
  :animation="{ time: 3000 }"
>
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent
        name="Example 8"
        :nav="true"
        :pauseOnHover="false"
        :swipe="false"
        :keyboard="false"
        :animation="{ time: 3000 }"
      >
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" />
      </SlideContent>
      <p>The animation keeps going under the mouse, dragging does nothing and the arrow keys are ignored.</p>
    </NucleusBox>

    <NucleusBox class="example" title="Event change">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 9" :nav="true" @change="(index) => changeIndex = index">
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 9" :nav="true" :animation="{ disabled: true }" @change="(index) => (changeIndex = index)">
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" />
        <SlideItem :img="images.motorcycle" />
      </SlideContent>
      <p>Visible slide: <code>{{ changeIndex }}</code></p>
    </NucleusBox>

    <NucleusBox v-for="variant in variants" :key="variant.name" class="example" :title="`Variant ${variant.name}`">
      <NucleusCode language="html">
        {{`<SlideContent variant="${variant.name}" :nav="true" fullscreen>
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent :name="`Variant ${variant.name}`" :variant="variant.name" :nav="true" fullscreen>
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" />
        <SlideItem title="Modern Office" :img="images.newYork" titleHidden />
      </SlideContent>
      <p>{{ variant.description }}</p>
    </NucleusBox>

    <NucleusBox class="example" title="Style with CSS variables">
      <NucleusCode language="css">
        {{`.my-slides {
  --slidecontent-height: 250px;
  --slidecontent-radius: 24px;
  --slidecontent-transition: 1s;
  --slidecontent-button-color: #41b883;
  --slidecontent-bullet-active-color: #41b883;
  --slidecontent-title-color: #fff;
  --slidecontent-title-background: rgba(65, 184, 131, 0.6);
}`}}
      </NucleusCode>
      <SlideContent class="my-slides" name="Example 10" :nav="true">
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem title="Faith in God" :img="images.favela" />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Customize a variant with CSS variables">
      <NucleusCode language="html">
        {{`<SlideContent class="my-glass" variant="glass" :nav="true">...</SlideContent>

<style>
.my-glass {
  --slidecontent-bullet-active-color: #41b883;
  --slidecontent-fullscreen-background: #0b1f17;
}
</style>`}}
      </NucleusCode>
      <SlideContent class="my-glass" name="Example 11" variant="glass" :nav="true" fullscreen>
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Slides with links and hidden titles">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 12" :nav="true">
  <SlideItem
    title="slidecontent-vue on GitHub"
    img="/assets/new-york.jpg"
    url="https://github.com/criar-art/slidecontent-vue"
    target="_blank"
  />
  <SlideItem title="Motorcycle" img="/assets/motorcycle.jpg" titleHidden />
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 12" :nav="true">
        <SlideItem
          title="slidecontent-vue on GitHub"
          :img="images.newYork"
          url="https://github.com/criar-art/slidecontent-vue"
          target="_blank"
        />
        <SlideItem title="Motorcycle" :img="images.motorcycle" titleHidden />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Labels of the buttons">
      <NucleusCode language="html">
        {{`<SlideContent
  name="Exemplo 13"
  :nav="true"
  fullscreen
  labelPrev="Slide anterior"
  labelNext="Próximo slide"
  labelBullet="Ir para o slide"
  labelFullscreen="Tela cheia"
  labelExitFullscreen="Sair da tela cheia"
>
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent
        name="Exemplo 13"
        :nav="true"
        fullscreen
        labelPrev="Slide anterior"
        labelNext="Próximo slide"
        labelBullet="Ir para o slide"
        labelFullscreen="Tela cheia"
        labelExitFullscreen="Sair da tela cheia"
      >
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Fé em Deus" :img="images.favela" />
      </SlideContent>
      <p>The buttons show icons: the labels are read by screen readers (aria-label).</p>
    </NucleusBox>

    <NucleusBox class="example" title="Register globally">
      <NucleusCode language="javascript">
        {{`import { createApp } from 'vue'
import SlideContentVue from 'slidecontent-vue'
import App from './App.vue'

// <SlideContent> and <SlideItem> in every component, without imports
createApp(App).use(SlideContentVue).mount('#app')`}}
      </NucleusCode>
    </NucleusBox>

    <NucleusBox class="example" title="How it works">
      <p>Each <code>SlideItem</code> registers itself in the parent <code>SlideContent</code>, in page order. The first item with <code>actived</code> starts visible, otherwise the first item.</p>
      <p>Slides change by the buttons, the bullets, a swipe (mouse, pen or touch), the arrow keys or the automatic animation, every 6 seconds by default. A manual change restarts the countdown.</p>
      <p>The animation pauses while the mouse is over the slider or the keyboard focus is inside it, and does not run when the system asks for reduced motion.</p>
    </NucleusBox>
  </Nucleus>
</template>

<style>
.example {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.example p {
  margin: 0;
}
.example .slide-content {
  width: 100%;
}
.my-slides {
  --slidecontent-height: 250px;
  --slidecontent-radius: 24px;
  --slidecontent-transition: 1s;
  --slidecontent-button-color: #41b883;
  --slidecontent-bullet-active-color: #41b883;
  --slidecontent-title-color: #fff;
  --slidecontent-title-background: rgba(65, 184, 131, 0.6);
}
.my-glass {
  --slidecontent-bullet-active-color: #41b883;
  --slidecontent-fullscreen-background: #0b1f17;
}
.favela h1 {
  font-family: 'Great Vibes', cursive;
}
.favela img {
  filter: saturate(2) brightness(1.2);
}
</style>
