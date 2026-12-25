/* Denna fil innehåller komponenten för att lägga till en bok */

<script setup>
import { ref } from 'vue'

defineProps({
  saving: Boolean,
})

const emit = defineEmits(['add-book'])

const title = ref('')
const bookNumber = ref(1)
const isRead = ref(false)

// Funktion för att skicka bokdata till föräldrakomponenten när formuläret skickas
function submitBook() {
  const cleanTitle = title.value.trim()
  if (!cleanTitle) return

  emit('add-book', {
    title: cleanTitle,
    book_number: bookNumber.value,
    is_read: isRead.value,
  })
}
</script>

<template>¨
<!--Formulär för att lägga till en bok-->
  <form @submit.prevent="submitBook">
    <h2>Lägg till en bok</h2>

    <label>
      Titel
      <input v-model="title" type="text" required maxlength="150" />
    </label>

    <label>
      Boknummer
      <input v-model.number="bookNumber" type="number" min="1" max="7" step="1" required />
    </label>

    <label>
      <input v-model="isRead" type="checkbox" />
      Jag har läst boken
    </label>

    <button type="submit" :disabled="saving || !title.trim()">
      Lägg till
    </button>
  </form>
</template>

<style scoped>
form {
  display: grid;
  gap: 1rem;
  box-sizing: border-box;
  width: 100%;
  max-width: 32rem;
  margin-top: 2rem;
  padding: clamp(1rem, 4vw, 2rem);
  border: 1px solid #8e6e4d;
  background: #302326;
  color: #f5ebdc;
}

h2 {
  margin: 0;
  font-family: Georgia, serif;
  font-size: 1.65rem;
  font-weight: normal;
}

label {
  display: block;
  color: #ddcfc0;
}

input[type='text'],
input[type='number'] {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin-top: 0.35rem;
  padding: 0.65rem 0.75rem;
  border: 1px solid #8e6e4d;
  background: #211a19;
  color: #f5ebdc;
  font: inherit;
}

input[type='checkbox'] {
  accent-color: #e1be86;
}

button {
  justify-self: start;
  padding: 0.7rem 1.15rem;
  border: 1px solid #e1be86;
  background: transparent;
  color: #f4d19b;
  font: inherit;
  cursor: pointer;
}

button:hover:not(:disabled) {
  background: #e1be86;
  color: #211a19;
}

button:disabled {
  opacity: 0.55;
  cursor: default;
}

input:focus-visible,
button:focus-visible {
  outline: 2px solid #e1be86;
  outline-offset: 3px;
}
</style>