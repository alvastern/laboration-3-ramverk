/*  Denna fil innehåller vyn för att visa böcker */

<script setup>
import { onMounted, ref } from 'vue'
import BookForm from '../components/BookForm.vue'

const books = ref([])
const loading = ref(true)
const saving = ref(false)
const error = ref('')

// Asynkron funktion för att hämta böcker från min API och uppdatera komponenten
async function loadBooks() {
  loading.value = true
  error.value = ''

  // Try för att hämta böcker och fånga upp eventuella fel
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

// Asynkron funktion för att ändra böcker i API:et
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

// Asynkron funktion för att lägga till en bok i API:et
function addBook(book) {
  return changeBooks('/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  })
}

// Asynkron funktion för att ta bort en bok från API:et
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
  <!-- Vyn för att visa böckerna i webbapplikationen -->
  <main class="books-page">
    <h1>Harry Potter-böcker</h1>

    <!--Felmeddelande-->
    <p v-if="error" role="alert">{{ error }}</p>
    <p v-if="loading">Hämtar böcker …</p>
    <p v-else-if="books.length === 0 && !error">Det finns inga böcker ännu.</p>

    <!--Lista där böckerna visas-->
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
.books-page {
  box-sizing: border-box;
  min-height: calc(100dvh - 4.5rem);
  padding: clamp(2rem, 6vw, 5rem) max(1.25rem, calc((100% - 44rem) / 2));
  background: linear-gradient(160deg, #44252b, #211a19 55%);
  color: #f5ebdc;
}

h1 {
  margin: 0 0 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #8e6e4d;
  font-family: Georgia, serif;
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: normal;
  line-height: 1.15;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  padding-block: 0.75rem;
  border-bottom: 1px solid #644c3c;
}

li span:first-child {
  flex: 1 1 16rem;
  min-width: 0;
  overflow-wrap: anywhere;
}

li span:nth-child(2) {
  color: #ddcfc0;
}

li button {
  padding: 0.45rem 0.75rem;
  border: 1px solid #8e6e4d;
  background: transparent;
  color: #f4d19b;
  font: inherit;
  cursor: pointer;
}

li button:hover:not(:disabled) {
  background: #e1be86;
  color: #211a19;
}

li button:focus-visible {
  outline: 2px solid #e1be86;
  outline-offset: 3px;
}

li button:disabled {
  opacity: 0.55;
  cursor: default;
}
</style>