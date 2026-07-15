import { createRouter, createWebHistory } from '@ionic/vue-router'
import { RouteRecordRaw } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import AlbumPage from '@/views/AlbumPage.vue'
import CollectionPage from '@/views/CollectionPage.vue'
import LoginPage from '@/views/LoginPage.vue'
import ProfilePage from '@/views/ProfilePage.vue'
import RegisterPage from '@/views/RegisterPage.vue'
import ResetPasswordPage from '@/views/ResetPasswordPage.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginPage
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterPage
  },
  {
    path: '/reset-password',
    name: 'ResetPassword',
    component: ResetPasswordPage
  },
  {
    path: '/tabs/',
    component: () => import('@/views/TabsPage.vue'),
    children: [
      {
        path: 'album',
        name: 'Album',
        component: AlbumPage,
        meta: { requiresAuth: true }
      },
      {
        path: 'collection',
        name: 'Collection',
        component: CollectionPage,
        meta: { requiresAuth: true }
      },
      {
        path: 'profile',
        name: 'Profile',
        component: ProfilePage,
        meta: { requiresAuth: true }
      },
      {
        path: 'conquistas',
        name: 'Conquistas',
        component: ProfilePage,
        meta: { requiresAuth: true }
      },
      {
        path: '',
        redirect: '/tabs/album'
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const { isAuthenticated } = useAuth()

  if (to.meta.requiresAuth && !isAuthenticated.value) {
    next('/login')
    return
  }

  if ((to.path === '/login' || to.path === '/register' || to.path === '/reset-password') && isAuthenticated.value) {
    next('/tabs/album')
    return
  }

  next()
})

export default router
