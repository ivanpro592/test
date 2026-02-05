import { createMemoryHistory, createRouter } from 'vue-router'
import projects from '@/pages/projects.vue'
import todo from '@/pages/todo.vue'

const routes = [
	{ path: '/', component: projects },
	{ path: '/about', component: todo },
]

const router = createRouter({
	history: createMemoryHistory(),
	routes,
})
export default router
