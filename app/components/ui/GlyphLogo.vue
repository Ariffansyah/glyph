<script setup lang="ts">
import { pixelPath, viewBoxOf } from '~/utils/glyphs'

const ROWS = [
  '.....gg.....',
  '.....mm.....',
  '...pppppp...',
  '..bbpppppp..',
  '.bppppppppP.',
  '.ppwwppwwpP.',
  '.ppwkppwkpP.',
  '.ppwkppwkpP.',
  '.pppppPpppP.',
  '.PppppppPPP.',
  '..PPppppPP..',
  '...PPPPPP...',
]

// Fixed colours, matching favicon.svg: themed ink and canvas would invert the eyes.
const FILLS = { g: 'fill-[#8fe3b4]', m: 'fill-[#7f74c4]', p: 'fill-[#ff6fc1]', P: 'fill-[#c23d8c]', b: 'fill-[#ffb0dc]', w: 'fill-[#f7f4ff]', k: 'fill-[#14102e]' } as const

const layers = Object.entries(FILLS).map(([key, fill]) => ({ key, fill, path: pixelPath(ROWS, key) }))
</script>

<template>
  <svg :viewBox="viewBoxOf(ROWS)" shape-rendering="crispEdges" aria-hidden="true" focusable="false">
    <path v-for="layer in layers" :key="layer.key" :d="layer.path" :class="layer.fill" />
  </svg>
</template>
