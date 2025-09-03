// src/router/index.js (Example)
import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue'; // Assuming you have a Home.vue
import Account from '@/views/Account.vue';
import Settings from '@/views/Settings.vue';
import Login from '@/views/Login.vue'; // Assuming you have a Login.vue
import ReportProblem from '@/views/ReportProblem.vue';
import Users from '@/views/Users.vue'; // Assuming you have a Users.vue

const routes = [
  { path: '/', component: Home },
  { path: '/account', component: Account },
  { path: '/settings', component: Settings },
  { path: '/login', component: Login },
  { path: '/report-problem', component: ReportProblem },
  { path: '/users', component: Users },
  // ... other routes
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;