<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <RouterLink class="site-title" to="/">Harry Potter-böckerna</RouterLink>

      <nav class="site-nav" aria-label="Huvudmeny">
        <RouterLink to="/">Hem</RouterLink>
        <RouterLink to="/bocker">Böcker</RouterLink>
        <RouterLink to="/info">Info</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style>
body {
  margin: 0;
}
</style>

<style scoped>
.site-header {
  background: #211a19;
  border-bottom: 1px solid #8e6e4d;
}

.header-inner {
  width: min(72rem, calc(100% - 2rem));
  margin-inline: auto;
  padding-block: 0.75rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
}

.site-title {
  color: #f5ebdc;
  font-family: Georgia, serif;
  font-size: clamp(1.15rem, 3vw, 1.5rem);
  text-decoration: none;
}

.site-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.site-nav a {
  padding: 0.65rem 0.85rem;
  border-bottom: 2px solid transparent;
  color: #ddcfc0;
  text-decoration: none;
}

.site-nav a:hover {
  background: #38262a;
  color: #fff;
}

.site-nav a.router-link-exact-active {
  border-bottom-color: #e1be86;
  color: #f4d19b;
}

.site-header a:focus-visible {
  outline: 2px solid #e1be86;
  outline-offset: 3px;
}
</style>