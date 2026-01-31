import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Project from '../views/Project.vue'
import Task from '../views/Task.vue'

const routes = [
    { path: '/', redirect: '/dashboard' },
    { path: '/login', component: Login },
    { path: '/dashboard', component: Dashboard },
    { path: '/project', component: Project },
    { path: '/task', component: Task },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token')
    console.log('Route guard: to.path =', to.path, ', token exists =', !!token)
    if (to.path !== '/login' && !token) {
        console.log('No token, redirecting to login')
        next('/login')
    } else {
        console.log('Token exists or accessing login, proceeding to', to.path)
        next()
    }
})

export default router
