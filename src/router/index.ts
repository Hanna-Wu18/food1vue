import { createRouter, createWebHistory } from 'vue-router'

// Import halaman
import Home from '../Home.vue';
import Register from '../views/Register.vue'
import Login from '../views/Login.vue'
import Menu from '../views/Menu.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
  },
  {
    path: '/menu',
    name: 'Menu',
    component: Menu,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router









// import { createRouter, createWebHistory } from 'vue-router'
// import Home from "../views/Home.vue"   // pastikan ini ada

// const router = createRouter({
//   history: createWebHistory(),
//   routes: [
//     {
//       path: '/',
//       name: 'Home',
//       component: Home,
//     },
//     // tambahkan routes lain (Register, Login, Menu)
//     {
//       path: '/register',
//       name: 'Register',
//       component: () => import('../views/Register.vue')
//     },
//     {
//       path: '/login',
//       name: 'Login',
//       component: () => import('../views/Login.vue')
//     },
//     {
//       path: '/menu',
//       name: 'Menu',
//       component: () => import('../views/Menu.vue')
//     },
//   ],
// })

// export default router