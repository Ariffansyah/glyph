<script setup lang="ts">
import { computed } from 'vue'
import { automatonPresets } from '#shared/presets/automatonPresets'
import { graphPresets } from '#shared/presets/graphPresets'
import type { Topic } from '#shared/types/topic'
import AutomatonWorkspace from '~/components/simulator/AutomatonWorkspace.vue'
import GraphWorkspace from '~/components/simulator/GraphWorkspace.vue'

const props = defineProps<{ topic: Topic, presetId: string }>()

const graphPreset = computed(() => graphPresets.find(preset => preset.id === props.presetId))
const automatonPreset = computed(() => automatonPresets.find(preset => preset.id === props.presetId))
</script>

<template>
  <AutomatonWorkspace v-if="topic === 'dfa' && automatonPreset" :preset="automatonPreset" embedded />
  <GraphWorkspace v-else-if="topic !== 'dfa' && graphPreset" :algorithm="topic" :preset="graphPreset" embedded />
</template>
