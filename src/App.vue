<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav>
    <RouterLink to="/bocker">Böcker</RouterLink>
  </nav>

  <RouterView />
</template>