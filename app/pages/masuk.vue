<script setup lang="ts">
import AuthForm from '~/components/account/AuthForm.vue'
import { usePageMeta } from '~/composables/usePageMeta'

usePageMeta('Masuk', 'Masuk atau buat akun Glyph untuk menyimpan XP, lencana, dan posisimu di peringkat.', false)
</script>

<template>
  <AuthForm />
</template>
