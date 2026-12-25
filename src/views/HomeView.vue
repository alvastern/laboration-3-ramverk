/* Denna fil innehåller vyn för startsidan

<script setup>
import { RouterLink } from 'vue-router'

const covers = [1, 2, 3, 4, 5, 6]
</script>

<template>
  <main class="home">
    <div class="book-banner">
      <img
        v-for="number in covers"
        :key="number"
        :src="`/images/bok-${number}.jpg`"
        alt=""
      />
    </div>

    <section class="intro">
      <h1>Harry Potter-böckerna</h1>
      <p>
        Från Harrys första år på Hogwarts till den sista striden mot Voldemort.
        Här kan du samla böckerna och hålla koll på vilka du har läst.
      </p>
      <RouterLink class="book-link" to="/bocker">
        Visa boklistan →
      </RouterLink>
    </section>
  </main>
</template>

<style scoped>
.home {
  width: 100%;
  margin: 0;
  background: #211a19;
  color: #f5ebdc;
}

.book-banner {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  align-items: end;
  gap: clamp(0.5rem, 2vw, 1.25rem);
  padding: clamp(1rem, 4vw, 3rem);
  background: linear-gradient(160deg, #51292f, #241a1c 70%);
  border-bottom: 1px solid #8e6e4d;
}

.book-banner img {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: contain;
  filter: drop-shadow(0 0.6rem 0.45rem rgb(0 0 0 / 45%));
}

.intro {
  padding: clamp(1.75rem, 5vw, 4rem);
  text-align: center;
}

h1 {
  margin: 0;
  font-family: Georgia, serif;
  font-size: clamp(2rem, 6vw, 4rem);
  font-weight: normal;
  line-height: 1.1;
}

p {
  max-width: 46ch;
  margin: 1rem auto 1.5rem;
  color: #ddcfc0;
  line-height: 1.65;
}

.book-link {
  display: inline-block;
  border: 1px solid #e1be86;
  padding: 0.7rem 1.15rem;
  color: #f4d19b;
  text-decoration: none;
}

.book-link:hover,
.book-link:focus-visible {
  background: #e1be86;
  color: #211a19;
}

@media (max-width: 600px) {
  .book-banner {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>