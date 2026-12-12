<script setup lang="ts" generic="TPreset extends Preset">
import { computed, useId } from 'vue'
import type { Preset } from '#shared/types/preset'
import FormField from '~/components/ui/FormField.vue'

const props = defineProps<{
  title: string
  sourceLabel: string
  hint: string
  presets: readonly TPreset[]
  errors: readonly string[]
}>()
const emit = defineEmits<{ preset: [preset: TPreset] }>()
const source = defineModel<string>({ required: true })

const titleId = useId()
const presetsId = useId()
const hintId = useId()
const errorsId = useId()
const invalid = computed(() => props.errors.length > 0)
</script>

<template>
  <section class="panel flex flex-col gap-5" :aria-labelledby="titleId">
    <h2 :id="titleId" class="panel-title">
      {{ title }}
    </h2>
    <div class="flex flex-col gap-2">
      <p :id="presetsId" class="subhead">
        Contoh siap pakai
      </p>
      <div class="flex flex-wrap gap-2" role="group" :aria-labelledby="presetsId">
        <button v-for="preset in presets" :key="preset.id" type="button" class="control" @click="emit('preset', preset)">
          {{ preset.name }}
        </button>
      </div>
    </div>
    <FormField v-slot="{ fieldId }" :label="sourceLabel">
      <textarea
        :id="fieldId"
        v-model="source"
        rows="9"
        spellcheck="false"
        autocapitalize="off"
        class="field resize-y leading-6"
        :aria-invalid="invalid"
        :aria-describedby="`${hintId} ${errorsId}`"
      />
      <p :id="hintId" class="text-xs leading-5 text-mute">
        {{ hint }}
      </p>
    </FormField>
    <slot />
    <div :id="errorsId" aria-live="polite">
      <ul v-if="invalid" class="flex flex-col gap-1.5 rounded-md border border-bad/70 bg-bad/10 p-3 text-sm leading-5 text-ink">
        <li v-for="error in errors" :key="error">
          {{ error }}
        </li>
      </ul>
    </div>
  </section>
</template>
