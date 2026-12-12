<script setup lang="ts">
import { findBattle } from '#shared/battles/catalog'
import { createError, useRoute } from '#imports'
import BattleView from '~/components/battle/BattleView.vue'
import { usePageMeta } from '~/composables/usePageMeta'

const route = useRoute()
const battle = findBattle(String(route.params.id))
if (!battle) throw createError({ statusCode: 404, statusMessage: 'Battle ini tidak ada.' })

usePageMeta(`Battle: ${battle.title}`, `${battle.goal} ${battle.brief[0] ?? ''}`)
</script>

<template>
  <BattleView :battle />
</template>
