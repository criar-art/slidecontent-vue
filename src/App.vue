<script setup>
import Nucleus, { NucleusBox, NucleusCode } from 'nucleus-vue'
import { SlideContent, SlideItem } from './main-slidecontent'
import { configApp } from './App.config'

const variants = ['dark', 'minimal', 'rounded', 'glass']

const images = {
  ermelino: '/assets/ermelino.jpg',
  favela: '/assets/faveladascriancas.jpg',
  motorcycle: '/assets/motorcycle.jpg',
  newYork: '/assets/new-york.jpg',
}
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

    <NucleusBox class="example" title="Without navigation">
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
        {{`<SlideContent
  name="Example 3"
  :nav="true"
  :animation="{ direction: 'prev', time: 10000 }"
>
  <SlideItem title="Ermelino Matarazzo" img="/assets/ermelino.jpg" />
  <SlideItem title="Faith in God" img="/assets/faveladascriancas.jpg" />
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 3" :nav="true" :animation="{ direction: 'prev', time: 10000 }">
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Prop border">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 4" :nav="true" border>
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 4" :nav="true" border>
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" actived />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Prop squared">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 5" :nav="true" border squared>
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 5" :nav="true" border squared>
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" actived />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Props loop, bullets and height">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 6" :loop="false" bullets :height="400" :animation="{ disabled: true }">
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 6" :loop="false" bullets :height="400" :animation="{ disabled: true }">
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" />
        <SlideItem :img="images.motorcycle" />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Ready-made styles: prop variant">
      <NucleusCode language="html">
        {{`<SlideContent variant="dark" :nav="true">...</SlideContent>
<SlideContent variant="minimal" :nav="true">...</SlideContent>
<SlideContent variant="rounded" :nav="true">...</SlideContent>
<SlideContent variant="glass" :nav="true">...</SlideContent>`}}
      </NucleusCode>
      <template v-for="variant in variants" :key="variant">
        <h3>{{ variant }}</h3>
        <SlideContent :name="`Variant ${variant}`" :variant="variant" :nav="true" :height="220">
          <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
          <SlideItem class="favela" title="Faith in God" :img="images.favela" />
          <SlideItem :img="images.newYork" />
        </SlideContent>
      </template>
    </NucleusBox>

    <NucleusBox class="example" title="Style with CSS variables">
      <NucleusCode language="css">
        {{`.my-slides {
  --slidecontent-height: 250px;
  --slidecontent-radius: 24px;
  --slidecontent-transition: 1s;
  --slidecontent-button-color: #41b883;
  --slidecontent-bullet-active-color: #41b883;
}`}}
      </NucleusCode>
      <SlideContent class="my-slides" name="Example 7" :nav="true">
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Faith in God" :img="images.favela" />
      </SlideContent>
    </NucleusBox>

    <NucleusBox class="example" title="Slides with links and hidden titles">
      <NucleusCode language="html">
        {{`<SlideContent name="Example 8" :nav="true">
  <SlideItem
    title="slidecontent-vue on GitHub"
    img="/assets/new-york.jpg"
    url="https://github.com/criar-art/slidecontent-vue"
    target="_blank"
  />
  <SlideItem title="Motorcycle" img="/assets/motorcycle.jpg" titleHidden />
</SlideContent>`}}
      </NucleusCode>
      <SlideContent name="Example 8" :nav="true">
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
  name="Exemplo 9"
  :nav="true"
  labelPrev="Slide anterior"
  labelNext="Próximo slide"
  labelBullet="Ir para o slide"
>
  ...
</SlideContent>`}}
      </NucleusCode>
      <SlideContent
        name="Exemplo 9"
        :nav="true"
        labelPrev="Slide anterior"
        labelNext="Próximo slide"
        labelBullet="Ir para o slide"
      >
        <SlideItem title="Ermelino Matarazzo" :img="images.ermelino" />
        <SlideItem class="favela" title="Fé em Deus" :img="images.favela" />
      </SlideContent>
      <p>The buttons show icons: the labels are read by screen readers (aria-label).</p>
    </NucleusBox>

    <NucleusBox class="example" title="How it works">
      <p>Each <code>SlideItem</code> registers itself in the parent <code>SlideContent</code>, in page order. The first item with <code>actived</code> starts visible, otherwise the first item.</p>
      <p>Slides change by the buttons, the bullets, a swipe (mouse, pen or touch), the arrow keys or the automatic animation, every 6 seconds by default. A manual change restarts the countdown.</p>
      <p>The animation pauses while the mouse is over the slider or the focus is inside it, and does not run when the system asks for reduced motion.</p>
      <p>The <code>change</code> event sends the index of the visible slide.</p>
    </NucleusBox>
  </Nucleus>
</template>

<style>
.example {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.example p,
.example h3 {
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
}
.favela h1 {
  font-family: 'Great Vibes', cursive;
}
.favela img {
  filter: saturate(2) brightness(1.2);
}
</style>
