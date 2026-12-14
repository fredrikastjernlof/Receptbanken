import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RecipesView from '../views/RecipesView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'start',
      component: HomeView,
    },
    {
      path: '/recept',
      name: 'recept',
      component: RecipesView,
    },
    {
      path: '/om-vue',
      name: 'om-vue',
      component: AboutView,
    },
    {
      path: '/recept/:id',
      name: 'recept-detaljer',
      component: () => import('@/views/RecipeDetailView.vue')
    }
  ],
})

export default router
