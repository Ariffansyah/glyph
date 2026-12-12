<script setup lang="ts">
import LegalPage from '~/components/legal/LegalPage.vue'
import { usePageMeta } from '~/composables/usePageMeta'
import { termsOfService } from '~/utils/legalDocuments'

usePageMeta(termsOfService.title, termsOfService.summary)
</script>

<template>
  <LegalPage :content="termsOfService" />
</template>
