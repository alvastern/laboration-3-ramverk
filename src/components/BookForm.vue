<script setup>
import { ref } from 'vue'

defineProps({
  saving: Boolean,
})

const emit = defineEmits(['add-book'])

const title = ref('')
const bookNumber = ref(1)
const isRead = ref(false)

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

<template>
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
  gap: 0.75rem;
  max-width: 24rem;
}

label {
  display: block;
}

input[type='text'],
input[type='number'] {
  display: block;
  box-sizing: border-box;
  width: 100%;
  padding: 0.5rem;
}

button {
  justify-self: start;
  padding: 0.5rem 1rem;
}
</style>