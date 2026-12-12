<script setup lang="ts">
import { XP } from '#shared/course/catalog'
import type { Track } from '#shared/types/course'
import { useTrace } from '~/composables/useTrace'
import PageIntro from '~/components/layout/PageIntro.vue'
import ResultCard from '~/components/ui/ResultCard.vue'
import TraceFigure from './TraceFigure.vue'
import TracePanel from './TracePanel.vue'

const props = defineProps<{ track: Track }>()

const { trace, task, cursor, phase, position, note, mistakes, allowed, pickable, outcome, submit, next, restart } = useTrace(props.track.topic)
</script>

<template>
  <div class="flex flex-col gap-6">
    <PageIntro
      :track
      :meta="`Lab hitung · ${XP.trace} XP`"
      :title="`Jalankan ${track.label} dengan tanganmu`"
      summary="Kali ini kamu yang menjadi algoritmanya. Pilih langkah berikutnya dan hitung nilainya, lalu mesin simulasi memeriksa setiap jawaban. Lulus jika minimal 80% langkah benar pada percobaan pertama."
    />
    <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <section class="panel" aria-label="Keadaan algoritma saat ini">
        <TraceFigure :model="trace.model" :position :select-action="pickable ? 'Jawab dengan' : undefined" @select="submit" />
      </section>
      <ResultCard v-if="outcome" :outcome retry-label="Coba soal baru" @restart="restart" />
      <TracePanel
        v-else-if="task"
        :key="cursor"
        :task
        :phase
        :number="cursor + 1"
        :total="trace.tasks.length"
        :mistakes
        :allowed
        :note
        @submit="submit"
        @next="next"
      />
    </div>
  </div>
</template>
