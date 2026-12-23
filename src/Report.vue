<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import RouterView from './RouterView.vue'
import { tasks, references, events, argumentsList, reviewed } from './report.json'

const sections = { rules: 'Scope', timeline: 'Timeline', debate: 'Debate', sources: 'Sources' }
const filters = ['All', ...new Set(tasks.map((task) => task.category))]
const filter = ref('All')
const interactive = ref(false)
const dark = ref(false)
function theme() {
  dark.value = !dark.value
  document.body.classList.toggle('night', dark.value)
}
onMounted(() => (interactive.value = true))
onBeforeUnmount(() => document.body.classList.remove('night'))
</script>

<template>
  <a class="skip" href="#rules">Skip to the report</a>
  <div class="mast" id="overview">
    <header class="wrap flex items-center justify-between flex-wrap">
      <a class="brand" href="#overview"><i></i>Faultline</a>
      <nav aria-label="Report" class="flex justify-between sm:gap-8">
        <a v-for="(name, id) in sections" :key="id" :href="'#' + id">{{ name }}</a>
      </nav>
      <button
        v-if="interactive"
        class="theme"
        :aria-pressed="dark"
        aria-label="Dark reading mode"
        @click="theme"
      >
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z" />
        </svg>
      </button>
    </header>
    <RouterView>
      <div class="intro">
        <div class="kicker">Technology policy</div>
        <h1>Claude’s research<br />restrictions</h1>
        <p>
          Ask Claude to improve a training algorithm and an older model may take over. Anthropic’s
          own researchers keep access. Who benefits from that difference?
        </p>
        <div class="byline">
          By Rae ARK <span>/</span> <time :datetime="reviewed">23 December 2026</time>
        </div>
      </div>
    </RouterView>
  </div>
  <main class="wrap">
    <section id="rules" class="chapter">
      <div>
        <h2>What’s affected?</h2>
        <p>
          Opus 5.6 screens requests about pretraining. Sonnet 5.6 lacks that filter. Both models
          have limits built into their training.
        </p>
        <a class="cite" :href="references.launch.url">Read the launch notes</a>
      </div>
      <div>
        <div
          v-if="interactive"
          class="filters flex flex-wrap gap-x-5"
          role="group"
          aria-label="Filter tasks"
        >
          <button v-for="f in filters" :key="f" :aria-pressed="filter === f" @click="filter = f">
            {{ f }}
          </button>
        </div>
        <details
          v-for="task in tasks"
          :key="task.id"
          v-show="filter === 'All' || filter === task.category"
        >
          <summary>
            <strong>{{ task.title }}</strong
            ><span>{{ task.category }}</span>
          </summary>
          <p>{{ task.body }} <a class="cite" :href="references[task.source].url">Source</a></p>
        </details>
        <p class="note">
          Anthropic estimates that fewer than 0.1% of sessions trigger this classifier. That figure
          counts all sessions. It tells us little about a lab running pretraining experiments every
          day.
        </p>
      </div>
    </section>
    <section
      v-for="[id, heading, lead, rows] in [
        [
          'timeline',
          'How it unfolded',
          'The first controversy was about a silent change in answer quality. The December release made model switches visible.',
          events,
        ],
        [
          'debate',
          'Who gets access?',
          'The same technique that cuts a small lab’s training costs could also help another lab build a powerful model without safeguards.',
          argumentsList,
        ],
      ]"
      :id="id"
      :key="id"
      class="chapter"
    >
      <div>
        <h2>{{ heading }}</h2>
        <p>{{ lead }}</p>
      </div>
      <div>
        <article v-for="row in rows" :key="row.title">
          <div v-if="row.date" class="date">{{ row.date }}</div>
          <h3>{{ row.title }}</h3>
          <p>
            {{ row.body }}
            <a class="cite" :href="references[row.source].url">{{
              references[row.source].publisher
            }}</a>
          </p>
        </article>
      </div>
    </section>
    <section id="sources" class="chapter">
      <div>
        <h2>Sources</h2>
        <p>
          This edition separates company disclosures from independent coverage. Policy details may
          change after publication.
        </p>
      </div>
      <div>
        <a class="source" v-for="r in references" :key="r.url" :href="r.url"
          ><strong>{{ r.publisher }}</strong
          ><span>{{ r.label }}</span></a
        >
      </div>
    </section>
    <footer class="flex flex-wrap items-start gap-5 justify-between py-10">
      <div>
        <a class="brand" href="#overview"><i></i>Faultline</a>
        <p>Independent publication by Rae ARK<br />© 2026 Rae ARK. All rights reserved.</p>
        <p>Unaffiliated with Anthropic. Trademarks belong to their respective owners.</p>
      </div>
      <a class="cite" href="./privacy.html">Privacy policy</a
      ><a class="cite" href="#overview">Back to top</a>
    </footer>
  </main>
</template>
