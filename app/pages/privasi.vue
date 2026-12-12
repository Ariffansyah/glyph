<script setup lang="ts">
import LegalPage from '~/components/legal/LegalPage.vue'
import { usePageMeta } from '~/composables/usePageMeta'
import { privacyPolicy } from '~/utils/legalDocuments'

usePageMeta(privacyPolicy.title, privacyPolicy.summary)
</script>

<template>
  <LegalPage :content="privacyPolicy" />
</template>
