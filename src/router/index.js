import { createRouter, createWebHistory } from 'vue-router'
import BooksView from '../views/BooksView.vue'
import HomeView from '../views/HomeView.vue'
import InfoView from '../views/InfoView.vue'

// Skapar routing för applikationen med tre rutter - hem, böcker och info
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/bocker', name: 'books', component: BooksView },
    { path: '/info', name: 'info', component: InfoView },
  ],
})

// Exporterar routingen
export default router
