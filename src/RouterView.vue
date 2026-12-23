<script setup>
import { computed, ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { references } from './report.json'
const model = ref('Opus 5.6')
const task = ref('Pretraining')
const fallback = computed(() => model.value === 'Opus 5.6' && task.value === 'Pretraining')
const canvas = ref(null),
  ready = ref(false),
  enabled = ref(false),
  running = ref(false)
const tasks = ['Pretraining', 'Fine-tuning', 'General coding']
const selected = ref(null)
const stages = computed(() => [
  {
    name: 'Request',
    pos: 'input',
    body: 'The selected task stands in for a prompt. This illustration runs entirely on your device.',
  },
  {
    name: model.value === 'Opus 5.6' ? 'Classifier' : 'No pretraining filter',
    pos: 'gate',
    body:
      model.value === 'Opus 5.6'
        ? 'An automated check looks for pretraining research. It can make mistakes, including on legitimate research.'
        : 'Sonnet skips this specific check. Its training still limits how much it knows about some research techniques.',
  },
  {
    name: model.value,
    pos: 'top',
    body: fallback.value
      ? 'The selected model hands off a flagged request. The lower path shows where it goes.'
      : 'This example continues on the selected model. Other safeguards can still apply.',
  },
  {
    name: 'Opus 5.5',
    pos: 'bottom',
    body: fallback.value
      ? 'The older model answers. Record the switch when comparing experimental results.'
      : 'The fallback stays idle in this example.',
  },
])
function inspect(index) {
  selected.value = selected.value === index ? null : index
  engine?.inspect(selected.value)
}
let engine,
  observer,
  media,
  disposed = false
function play() {
  running.value = !running.value
  engine?.setMotion(running.value)
}
function preference() {
  running.value = !media.matches
  engine?.setMotion(running.value)
}
function lost() {
  ready.value = false
  engine?.dispose()
  engine = null
}
watch([task, model], () => engine?.route(fallback.value))
onMounted(async () => {
  enabled.value = true
  media = matchMedia('(prefers-reduced-motion: reduce)')
  media.addEventListener('change', preference)
  preference()
  try {
    const gl = canvas.value.getContext('webgl2', { alpha: true, antialias: true })
    if (!gl) return
    const { createScene } = await import('./scene.js')
    if (disposed) return
    engine = createScene(canvas.value, gl, fallback.value, running.value)
    engine.inspect(selected.value)
    ready.value = true
    observer = new IntersectionObserver(([entry]) => engine?.visible(entry.isIntersecting))
    observer.observe(canvas.value)
  } catch {
    lost()
  }
})
onBeforeUnmount(() => {
  disposed = true
  media?.removeEventListener('change', preference)
  observer?.disconnect()
  engine?.dispose()
})
</script>

<template>
  <div class="wrap opening">
    <slot />
    <figure>
      <div class="graph" :class="{ fallback }">
        <svg v-if="!ready" viewBox="0 0 600 350" aria-hidden="true">
          <g fill="none" stroke-width="2">
            <path
              v-for="i in 21"
              :key="i"
              :d="'M40 175 Q130 ' + (80 + i * 9) + ' 250 175'"
              stroke="#a3d7ff"
              opacity=".55"
            />
            <path
              v-for="i in 21"
              :key="'a' + i"
              :d="'M250 175 C350 ' + (100 + i * 6) + ' 340 ' + (35 + i * 5) + ' 520 91'"
              stroke="#66caff"
              :opacity="fallback ? 0.14 : 0.8"
            />
            <path
              v-for="i in 21"
              :key="'b' + i"
              :d="'M250 175 C350 ' + (245 - i * 6) + ' 340 ' + (315 - i * 5) + ' 520 259'"
              stroke="#ff9455"
              :opacity="fallback ? 0.85 : 0.14"
            />
            <path
              v-for="i in 6"
              :key="'p' + i"
              :transform="'translate(' + i * 11 + ' 0)'"
              d="M175 88l72 33v145l-72-33z"
              fill="#254566"
              fill-opacity=".55"
              stroke="#adcce7"
            />
          </g>
        </svg>
        <canvas ref="canvas" aria-hidden="true" @webglcontextlost="lost"></canvas>
        <template v-for="(stage, i) in stages" :key="stage.pos">
          <button
            v-if="enabled"
            class="stage"
            :class="stage.pos"
            :aria-pressed="selected === i"
            @click="inspect(i)"
          >
            {{ stage.name }}
          </button>
          <span v-else class="stage" :class="stage.pos">{{ stage.name }}</span>
        </template>
      </div>
      <figcaption class="flex justify-between items-center">
        <span>{{
          enabled ? 'Select a label to inspect the route' : 'Claude app routing · Illustration'
        }}</span>
        <button v-if="ready" @click="play">{{ running ? 'Pause' : 'Play' }} motion</button>
      </figcaption>
      <p class="explain" v-if="selected !== null" role="status">{{ stages[selected].body }}</p>
    </figure>
  </div>
  <div class="wrap console">
    <div v-if="enabled" class="selectors">
      <label
        >Starting model<select aria-label="Starting model" v-model="model">
          <option>Opus 5.6</option>
          <option>Sonnet 5.6</option>
        </select></label
      >
      <label
        >Research task<select aria-label="Research task" v-model="task">
          <option v-for="t in tasks" :key="t">{{ t }}</option>
        </select></label
      >
    </div>
    <div role="status" aria-atomic="true" class="result">
      <strong>{{ fallback ? 'Routes to Opus 5.5' : 'Stays on ' + model }}</strong>
      <p v-if="fallback">
        For a flagged pretraining request, the app displays a model switch. API fallback is opt-in.
      </p>
      <p v-else-if="model === 'Sonnet 5.6'">
        Sonnet lacks this filter. Training still limits some research skills.
      </p>
      <p v-else>
        {{ task }} falls outside this filter’s target. Unintended switches remain possible.
      </p>
    </div>
    <a class="basis" :href="references.launch.url">Policy basis</a>
  </div>
</template>
