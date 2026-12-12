<script setup lang="ts">
import { computed } from 'vue'
import type { AutomatonFrame, Dfa } from '#shared/types/automaton'
import { circleLayout, linkGeometry, loopGeometry, STAGE_VIEWBOX } from '~/utils/geometry'
import { type NodeTone, statusTones } from '~/utils/tones'
import { groupTransitions, type TransitionLink } from '~/utils/transitionLinks'
import GlyphEdge from '~/components/visual/svg/GlyphEdge.vue'
import GlyphNode from '~/components/visual/svg/GlyphNode.vue'
import NodeHotspots from './NodeHotspots.vue'

const props = defineProps<{ dfa: Dfa, frame: AutomatonFrame, selectAction?: string }>()
const emit = defineEmits<{ select: [state: string] }>()

const START_LOOP_TILT = Math.PI / 3
const PAIR_BEND = 28

const layout = computed(() => circleLayout(props.dfa.states))

const states = computed(() => layout.value.points.map(point => ({
  ...point,
  tone: stateTone(point.id),
  accepting: props.dfa.accepting.includes(point.id),
  initial: point.id === props.dfa.start,
})))

const links = computed(() => groupTransitions(props.dfa.transitions).map(link => ({
  key: link.key,
  label: link.symbols.join(', '),
  active: isActive(link),
  geometry: geometryOf(link),
})))

function stateTone(id: string): NodeTone {
  return id === props.frame.state ? statusTones[props.frame.status] : 'idle'
}

function geometryOf(link: TransitionLink) {
  const from = layout.value.at(link.from)
  if (link.from !== link.to) return linkGeometry(from, layout.value.at(link.to), link.paired ? PAIR_BEND : 0)
  return loopGeometry(from, link.from === props.dfa.start ? START_LOOP_TILT : 0)
}

function isActive(link: TransitionLink): boolean {
  const move = props.frame.transition
  return move?.from === link.from && move.to === link.to
}
</script>

<template>
  <figure class="flex flex-col gap-3">
    <div class="relative mx-auto w-full max-w-xl">
      <svg :viewBox="STAGE_VIEWBOX" class="w-full" role="img" :aria-label="`DFA dengan ${dfa.states.length} state dan ${dfa.transitions.length} transisi`">
        <GlyphEdge
          v-for="link in links"
          :key="link.key"
          :geometry="link.geometry"
          :tone="link.active ? 'active' : 'idle'"
          :draw="link.active ? 'forward' : undefined"
          :label="link.label"
          directed
        />
        <GlyphNode
          v-for="state in states"
          :key="state.id"
          :x="state.x"
          :y="state.y"
          :label="state.id"
          :tone="state.tone"
          :accepting="state.accepting"
          :initial="state.initial"
        />
      </svg>
      <NodeHotspots v-if="selectAction" :points="layout.points" :action="selectAction" @select="emit('select', $event)" />
    </div>
    <figcaption class="text-xs text-mute">
      Panah masuk menandai state awal. Garis ganda menandai state penerima.
    </figcaption>
  </figure>
</template>
