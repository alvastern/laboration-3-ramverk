<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav aria-label="Huvudmeny">
    <RouterLink to="/">Hem</RouterLink>
    <RouterLink to="/bocker">Böcker</RouterLink>
    <RouterLink to="/info">Info</RouterLink>
  </nav>

  <RouterView />
</template>