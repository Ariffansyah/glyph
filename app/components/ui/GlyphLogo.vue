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

const FILLS = { g: 'fill-ok', m: 'fill-line-strong', p: 'fill-pink', P: 'fill-pink-dark', b: 'fill-blush', w: 'fill-ink', k: 'fill-canvas' } as const

const layers = Object.entries(FILLS).map(([key, fill]) => ({ key, fill, path: pixelPath(ROWS, key) }))
</script>

<template>
  <svg :viewBox="viewBoxOf(ROWS)" shape-rendering="crispEdges" aria-hidden="true" focusable="false">
    <path v-for="layer in layers" :key="layer.key" :d="layer.path" :class="layer.fill" />
  </svg>
</template>
