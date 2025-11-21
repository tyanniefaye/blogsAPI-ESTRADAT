import { createRouter, createWebHistory } from 'vue-router'

// Import components from the 'pages' directory as shown in the folder structure
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import AddBlog from '../pages/AddBlog.vue'
import EditBlog from '../pages/EditBlog.vue'


const routes = [
  // Home route (displaying the list of blog posts)
  { path: '/', name: 'Home', component: Home, meta: { requiresAuth: true } },
  
  // Route to create a new blog post
  { path: '/addBlog', name: 'AddBlog', component: AddBlog, meta: { requiresAuth: true } },
  
  // Route to edit a specific blog post, requiring an ID parameter
  { path: '/editBlog/:id', name: 'EditBlog', component: EditBlog, meta: { requiresAuth: true } },
  
  // Login route
  { path: '/login', name: 'Login', component: Login }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})


export default router