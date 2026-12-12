<script setup lang="ts">
import { useId } from 'vue'

defineProps<{ label: string }>()

const fieldId = useId()
</script>

<template>
  <div class="flex flex-col gap-2">
    <label :for="fieldId" class="subhead">{{ label }}</label>
    <slot :field-id="fieldId" />
  </div>
</template>
