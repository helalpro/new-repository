// pages/login.vue
<script setup lang="ts">
definePageMeta({
    middleware: 'auth'
})
</script>

<template>
  <h1>Login Page</h1>
  <h4>{{ !!data }}</h4>
</template>
