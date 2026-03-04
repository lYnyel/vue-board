import { createRouter, createWebHistory } from 'vue-router'
import BoardView from '../views/BoardView.vue'
import SettingsView from '../views/SettingsView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('../views/BoardView.vue') },
    { path: '/settings', component: SettingsView },
  ],
})

export default router
