<script setup>
import { onMounted, ref } from 'vue'

const books = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const response = await fetch('/api/books')

    if (!response.ok) {
      throw new Error(`Kunde inte hämta böckerna (${response.status}).`)
    }

    books.value = await response.json()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <main>
    <h1>Harry Potter-böcker</h1>
    <p v-if="loading">Hämtar böcker …</p>
    <p v-else-if="error" role="alert">{{ error }}</p>
    <p v-else-if="books.length === 0">Det finns inga böcker ännu.</p>

    <ul v-else>
      <li v-for="book in books" :key="book.id">{{ book.title }}</li>
    </ul>
  </main>
</template>