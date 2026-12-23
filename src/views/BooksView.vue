<script setup>
import { onMounted, ref } from 'vue'
import BookForm from '../components/BookForm.vue'

const books = ref([])
const loading = ref(true)
const saving = ref(false)
const error = ref('')

async function loadBooks() {
  loading.value = true
  error.value = ''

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
}

async function changeBooks(url, options) {
  saving.value = true
  error.value = ''

  try {
    const response = await fetch(url, options)

    if (!response.ok) {
      const result = await response.json().catch(() => null)
      throw new Error(result?.error || `Ändringen misslyckades (${response.status}).`)
    }

    await loadBooks()
  } catch (err) {
    error.value = err.message
  } finally {
    saving.value = false
  }
}

function addBook(book) {
  return changeBooks('/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  })
}

function removeBook(book) {
  if (window.confirm(`Vill du ta bort ”${book.title}”?`)) {
    return changeBooks(`/api/books/${book.id}`, {
      method: 'DELETE',
    })
  }
}

onMounted(loadBooks)
</script>

<template>
  <main>
    <h1>Harry Potter-böcker</h1>

    <p v-if="error" role="alert">{{ error }}</p>
    <p v-if="loading">Hämtar böcker …</p>
    <p v-else-if="books.length === 0 && !error">Det finns inga böcker ännu.</p>

    <ul v-else-if="books.length">
      <li v-for="book in books" :key="book.id">
        <span>{{ book.book_number }}. {{ book.title }}</span>
        <span>{{ book.is_read ? 'Läst' : 'Oläst' }}</span>
        <button type="button" :disabled="saving" @click="removeBook(book)">
          Ta bort
        </button>
      </li>
    </ul>

    <BookForm :saving="saving || loading" @add-book="addBook" />
  </main>
</template>

<style scoped>
ul {
  list-style: none;
  padding: 0;
}

li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  padding: 0.5rem 0;
}

button {
  padding: 0.35rem 0.75rem;
}
</style>